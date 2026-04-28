#!/bin/bash
# Amazon Linux 2023 Launch Template Script for React Grocery App
# This script installs Node.js, Nginx, builds the React app, and injects the EC2 Instance ID.

# 1. System Updates and Dependencies
sudo dnf update -y
sudo dnf install -y git curl

# Install Nginx
sudo dnf install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx

# Install Node.js (via NodeSource for AL2023)
curl -fsSL https://rpm.nodesource.com/setup_20.x | sudo bash -
sudo dnf install -y nodejs

# 2. Fetch the Instance ID using IMDSv2
TOKEN=`curl -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 21600"`
INSTANCE_ID=`curl -H "X-aws-ec2-metadata-token: $TOKEN" -v http://169.254.169.254/latest/meta-data/instance-id`

# 3. Setup the Application
# Replace this with the actual git repository URL if pulling from GitHub:
# git clone https://github.com/your-username/your-repo.git /home/ec2-user/app
# cd /home/ec2-user/app
# npm install
# npm run build

# Assuming the build folder is copied or generated at /home/ec2-user/app/dist
# If you are serving a pre-built zip, you would extract it to /usr/share/nginx/html instead.

# For this example, let's say we deploy directly to Nginx document root:
# sudo cp -r /home/ec2-user/app/dist/* /usr/share/nginx/html/

# 4. Inject the EC2 Instance ID for the Frontend
# We create a JSON file in the Nginx web root so the React app can fetch it at runtime.
cat <<EOF | sudo tee /usr/share/nginx/html/ec2-info.json
{
  "instanceId": "${INSTANCE_ID}",
  "cpuUtilization": "Monitoring..."
}
EOF

# Ensure proper permissions
sudo chown -R nginx:nginx /usr/share/nginx/html
sudo chmod -R 755 /usr/share/nginx/html

# Restart Nginx to serve the new files
sudo systemctl restart nginx
