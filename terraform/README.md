# CloudFront Deployment with Terraform

This directory contains Terraform configuration to deploy the "Release the Epstien Files" website to AWS CloudFront.

## Prerequisites

1. [Terraform](https://www.terraform.io/downloads.html) installed (version 1.2.0 or later)
2. AWS CLI installed and configured with appropriate credentials
3. Node.js and npm installed (for building the React app)

## Deployment Steps

### 1. Initialize Terraform

```bash
cd terraform
terraform init
```

### 2. Apply the Terraform Configuration

```bash
terraform apply
```

When prompted, type `yes` to confirm the deployment. This will create:
- An S3 bucket to host the website files
- A CloudFront distribution to serve the website

### 3. Note the Outputs

After the deployment is complete, Terraform will output:
- `cloudfront_domain_name`: The domain name of your CloudFront distribution
- `s3_bucket_name`: The name of the S3 bucket created for hosting

### 4. Deploy the Website

Use the deployment script to build and upload the website to the S3 bucket:

```bash
./deploy.sh <s3_bucket_name>
```

Replace `<s3_bucket_name>` with the S3 bucket name from the Terraform output.

### 5. Access Your Website

Your website will be available at the CloudFront domain name (output from Terraform).
It may take a few minutes for the CloudFront distribution to fully deploy.

## Cleanup

To remove all resources created by Terraform:

```bash
terraform destroy
```

When prompted, type `yes` to confirm the deletion of resources.

## Notes

- This configuration does not include a custom domain name. That can be added later.
- The S3 bucket has public read access to allow CloudFront to serve the content.
- CloudFront is configured to handle single-page application routing by redirecting 404s to index.html.
