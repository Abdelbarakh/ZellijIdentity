terraform {
  required_version = ">= 1.6"
  required_providers {
    aws = {
      source = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}
variable "bucket_arn" {
  type = string
  description = "Existing authorized S3 bucket ARN. This example creates no resources."
}
data "aws_iam_policy_document" "least_privilege" {
  statement {
    sid = "ReadOnlyObjects"
    actions = ["s3:GetObject"]
    resources = ["${var.bucket_arn}/reports/*"]
  }
}
output "policy_json" {
  value = data.aws_iam_policy_document.least_privilege.json
}
