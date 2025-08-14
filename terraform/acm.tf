# ACM Certificate configuration for releasetheepstienfiles.com

# Create an ACM certificate for the domain (must be in us-east-1 for CloudFront)
provider "aws" {
  alias  = "us-east-1"
  region = "us-east-1"
  profile = "512752756525_AdministratorAccess"
}

# Request a certificate
resource "aws_acm_certificate" "cert" {
  provider                  = aws.us-east-1  # CloudFront requires certificates in us-east-1
  domain_name               = "releasetheepstienfiles.com"
  subject_alternative_names = ["www.releasetheepstienfiles.com"]
  validation_method         = "DNS"

  lifecycle {
    create_before_destroy = true
  }
}

# Create DNS records for certificate validation
resource "aws_route53_record" "cert_validation" {
  for_each = {
    for dvo in aws_acm_certificate.cert.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  zone_id = aws_route53_zone.main.zone_id
  name    = each.value.name
  type    = each.value.type
  records = [each.value.record]
  ttl     = 60
}

# Certificate validation
resource "aws_acm_certificate_validation" "cert" {
  provider                = aws.us-east-1
  certificate_arn         = aws_acm_certificate.cert.arn
  validation_record_fqdns = [for record in aws_route53_record.cert_validation : record.fqdn]
}
