const path = require('path');
const http = require('http');
const https = require('https');
const { buffer } = require('node:stream/consumers');
const normalizePath = require('normalize-path');
const { imageSize } = require('image-size');
const { imageSizeFromFile } = require('image-size/fromFile');
const ratio = require('./ratio.js');

module.exports = {
    default: function(options) {
        options = options || {};
        options.root = options.root || '.';
        options.processEmptySize = options.processEmptySize || false;

        const projectRoot = path.resolve(options.root);

        return function(tree) {
            const htmlRelativePath = path.relative(process.cwd(), path.dirname(tree.options.to || ''));

            const promises = [];

            tree.match({ tag: 'img' }, img => {
                img.attrs = img.attrs || {};

                if (!img.attrs.src) {
                    return img;
                }

                const hasDimensions =
                    !isNaN(parseInt(img.attrs.width)) &&
                    !isNaN(parseInt(img.attrs.height));
                if (hasDimensions) {
                    return img;
                }

                const imagePath = translatePath(
                    projectRoot, htmlRelativePath, img.attrs.src, options.questionMarkAsVersion
                );

                const hasAuto =
                    img.attrs.width === 'auto' || img.attrs.height === 'auto';
                if (options.processEmptySize) {
                    if (!img.attrs.width) {
                        img.attrs.width = 'auto';
                    }

                    if (!img.attrs.height) {
                        img.attrs.height = 'auto';
                    }
                } else {
                    if (!hasAuto) {
                        return img;
                    }
                }

                promises.push(
                    getImageDimensions(imagePath)
                        .then(dimensions => {
                            dimensions = ratio(
                                { width: img.attrs.width, height: img.attrs.height },
                                dimensions
                            );

                            if (dimensions.width) {
                                img.attrs.width = dimensions.width;
                            }

                            if (dimensions.height) {
                                img.attrs.height = dimensions.height;
                            }
                        })
                        .catch(e => Promise.reject(e.message))
                );

                return img;
            });

            return Promise.all(promises).then(() => tree);
        };
    }
};

function translatePath(projectRoot, htmlRelativePath, imgPath, isQuestionMarkAsVersion) {
    if (/^https?:\/\//i.test(imgPath)) {
        return new URL(imgPath);
    }

    const imgProjectPath = path.join(htmlRelativePath, imgPath);
    let imgAbsolutePath = path.join(projectRoot, imgProjectPath);

    if (isQuestionMarkAsVersion) {
        // Translat dir/file.jpg?v=.. → dir/file.jpg
        imgAbsolutePath = imgAbsolutePath.replace(/\?[^/]*/, '');
    }

    return normalizePath(path.resolve(imgAbsolutePath));
}

function getImageDimensions(imgPath) {
    if (typeof imgPath === 'string') {
        return imageSizeFromFile(imgPath);
    }

    const httpModule = imgPath.protocol === 'https:' ? https : http;

    return new Promise((resolve, reject) => {
        httpModule.get(imgPath, response => resolve(buffer(response)))
            .on('error', reject);
    }).then(imageSize);
}
