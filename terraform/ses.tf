# AWS SES Configuration for releasetheepstienfiles.com

# SES Domain Identity
resource "aws_ses_domain_identity" "domain" {
  domain = "releasetheepstienfiles.com"
}

# SES Domain DKIM
resource "aws_ses_domain_dkim" "domain_dkim" {
  domain = aws_ses_domain_identity.domain.domain
}

# SES Domain Mail From
resource "aws_ses_domain_mail_from" "domain_mail_from" {
  domain           = aws_ses_domain_identity.domain.domain
  mail_from_domain = "mail.${aws_ses_domain_identity.domain.domain}"
}

# Route53 Records for SES Domain Verification
resource "aws_route53_record" "ses_verification" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "_amazonses.${aws_ses_domain_identity.domain.domain}"
  type    = "TXT"
  ttl     = "600"
  records = [aws_ses_domain_identity.domain.verification_token]
}

# Route53 Records for DKIM
resource "aws_route53_record" "dkim" {
  count   = 3
  zone_id = aws_route53_zone.main.zone_id
  name    = "${element(aws_ses_domain_dkim.domain_dkim.dkim_tokens, count.index)}._domainkey.${aws_ses_domain_identity.domain.domain}"
  type    = "CNAME"
  ttl     = "600"
  records = ["${element(aws_ses_domain_dkim.domain_dkim.dkim_tokens, count.index)}.dkim.amazonses.com"]
}

# Route53 MX Record for SES
resource "aws_route53_record" "mx" {
  zone_id = aws_route53_zone.main.zone_id
  name    = aws_ses_domain_identity.domain.domain
  type    = "MX"
  ttl     = "600"
  records = ["10 inbound-smtp.${data.aws_region.current.name}.amazonaws.com"]
}

# Route53 TXT Record for SPF
resource "aws_route53_record" "spf" {
  zone_id = aws_route53_zone.main.zone_id
  name    = aws_ses_domain_identity.domain.domain
  type    = "TXT"
  ttl     = "600"
  records = ["v=spf1 include:amazonses.com ~all"]
}

# Route53 Records for Mail From Domain
resource "aws_route53_record" "mail_from_mx" {
  zone_id = aws_route53_zone.main.zone_id
  name    = aws_ses_domain_mail_from.domain_mail_from.mail_from_domain
  type    = "MX"
  ttl     = "600"
  records = ["10 feedback-smtp.${data.aws_region.current.name}.amazonses.com"]
}

resource "aws_route53_record" "mail_from_spf" {
  zone_id = aws_route53_zone.main.zone_id
  name    = aws_ses_domain_mail_from.domain_mail_from.mail_from_domain
  type    = "TXT"
  ttl     = "600"
  records = ["v=spf1 include:amazonses.com ~all"]
}

# Get current AWS region
data "aws_region" "current" {}

# Get the current AWS account ID
data "aws_caller_identity" "current" {}

# S3 bucket for storing emails
resource "aws_s3_bucket" "email_bucket" {
  bucket = "email-${aws_ses_domain_identity.domain.domain}-${random_pet.email_bucket_name.id}"
}

# Random name for S3 email bucket
resource "random_pet" "email_bucket_name" {
  length    = 2
  separator = "-"
}

# S3 bucket ownership controls
resource "aws_s3_bucket_ownership_controls" "email_bucket" {
  bucket = aws_s3_bucket.email_bucket.id
  rule {
    object_ownership = "BucketOwnerPreferred"
  }
}

# S3 bucket ACL
resource "aws_s3_bucket_acl" "email_bucket" {
  depends_on = [aws_s3_bucket_ownership_controls.email_bucket]
  bucket     = aws_s3_bucket.email_bucket.id
  acl        = "private"
}

# S3 bucket policy to allow SES to write to the bucket
resource "aws_s3_bucket_policy" "email_bucket" {
  bucket = aws_s3_bucket.email_bucket.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "AllowSESPuts"
        Effect    = "Allow"
        Principal = { Service = "ses.amazonaws.com" }
        Action    = "s3:PutObject"
        Resource  = "${aws_s3_bucket.email_bucket.arn}/*"
        Condition = {
          StringEquals = {
            "aws:SourceAccount" = data.aws_caller_identity.current.account_id
          }
        }
      }
    ]
  })
}

# IAM role for Lambda function
resource "aws_iam_role" "lambda_role" {
  name = "email_forwarder_lambda_role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })
}

# IAM policy for Lambda to access S3 and SES
resource "aws_iam_policy" "lambda_policy" {
  name        = "email_forwarder_lambda_policy"
  description = "Policy for email forwarder Lambda function"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = [
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Effect   = "Allow"
        Resource = "arn:aws:logs:*:*:*"
      },
      {
        Action = [
          "s3:GetObject",
          "s3:DeleteObject"
        ]
        Effect   = "Allow"
        Resource = "${aws_s3_bucket.email_bucket.arn}/*"
      },
      {
        Action = [
          "ses:SendRawEmail"
        ]
        Effect   = "Allow"
        Resource = "*"
      }
    ]
  })
}

# Attach policy to role
resource "aws_iam_role_policy_attachment" "lambda_policy_attachment" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = aws_iam_policy.lambda_policy.arn
}

# Lambda function for email forwarding
resource "aws_lambda_function" "email_forwarder" {
  filename      = "${path.module}/lambda/email-forwarder.zip"
  function_name = "email-forwarder"
  role          = aws_iam_role.lambda_role.arn
  handler       = "index.handler"
  runtime       = "nodejs18.x"
  timeout       = 30
  memory_size   = 128

  environment {
    variables = {
      DOMAIN          = aws_ses_domain_identity.domain.domain
      EMAIL_BUCKET    = aws_s3_bucket.email_bucket.bucket
      REGION          = data.aws_region.current.name
      ALLOWED_DOMAINS = "releasetheepstienfiles.com" # Comma-separated list of allowed domains
    }
  }
}

# SES receipt rule set
resource "aws_ses_receipt_rule_set" "main" {
  rule_set_name = "main-rule-set"
}

# Set the rule set as active
resource "aws_ses_active_receipt_rule_set" "main" {
  rule_set_name = aws_ses_receipt_rule_set.main.rule_set_name
}

# SES receipt rule
resource "aws_ses_receipt_rule" "store_and_forward" {
  name          = "store-and-forward"
  rule_set_name = aws_ses_receipt_rule_set.main.rule_set_name
  recipients    = ["info@${aws_ses_domain_identity.domain.domain}"] # Add more recipients as needed
  enabled       = true
  scan_enabled  = true

  s3_action {
    bucket_name       = aws_s3_bucket.email_bucket.bucket
    position          = 1
    object_key_prefix = "incoming/"
  }

  lambda_action {
    function_arn    = aws_lambda_function.email_forwarder.arn
    position        = 2
    invocation_type = "Event"
  }
}

# Lambda permission for SES
resource "aws_lambda_permission" "allow_ses" {
  statement_id  = "AllowExecutionFromSES"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.email_forwarder.function_name
  principal     = "ses.amazonaws.com"
}

# Output the email bucket name
output "email_bucket_name" {
  value = aws_s3_bucket.email_bucket.bucket
}

# Output the SES domain identity ARN
output "ses_domain_identity_arn" {
  value = aws_ses_domain_identity.domain.arn
}
