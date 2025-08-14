# Route53 configuration for releasetheepstienfiles.com

# Create the Route53 zone for the domain
resource "aws_route53_zone" "main" {
  name = "releasetheepstienfiles.com"
}

# Create an A record that points to the CloudFront distribution
resource "aws_route53_record" "main_a" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "releasetheepstienfiles.com"
  type    = "A"

  alias {
    name                   = aws_cloudfront_distribution.website_distribution.domain_name
    zone_id                = aws_cloudfront_distribution.website_distribution.hosted_zone_id
    evaluate_target_health = false
  }
}

# Create a CNAME record for www that points to the main domain
resource "aws_route53_record" "www" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "www.releasetheepstienfiles.com"
  type    = "CNAME"
  ttl     = 300
  records = ["releasetheepstienfiles.com"]
}

# Output the Route53 name servers
output "name_servers" {
  description = "Name servers for the domain. Update these at your domain registrar."
  value       = aws_route53_zone.main.name_servers
}
