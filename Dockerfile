# Start from base AWS Lambda Node.js image
FROM public.ecr.aws/lambda/nodejs:18

# Puppeteer needs Chromium, so skip Puppeteer's Chromium download
ENV NODE_ENV=production
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=false
ENV AWS_NODEJS_CONNECTION_REUSE_ENABLED=1

# Install dependencies needed to run Chromium
RUN yum install -y \
    alsa-lib \
    atk \
    cups-libs \
    gtk3 \
    libXcomposite \
    libXcursor \
    libXdamage \
    libXext \
    libXi \
    libXrandr \
    libXScrnSaver \
    libXtst \
    pango \
    xorg-x11-fonts-Type1 \
    xorg-x11-utils \
    ipa-gothic-fonts \
    && yum clean all

# Set working directory
WORKDIR /var/task

# Copy and install dependencies
COPY package*.json ./
RUN npm install

# Copy the app code
COPY . .

# Set Lambda function entrypoint
CMD [ "index.handler" ]
