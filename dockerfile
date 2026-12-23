
FROM nginx:alpine

COPY dist/ /usr/share/nginx/html/
# Keep old GitHub Pages asset URLs working for browsers with a cached page.
RUN mkdir -p /usr/share/nginx/html/githubActions && \
    cp -r /usr/share/nginx/html/assets /usr/share/nginx/html/githubActions/assets

EXPOSE 80
