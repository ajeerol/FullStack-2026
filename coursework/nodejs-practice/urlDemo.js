import url from 'url';
/**
 *  URL module
*/

const urlString = 'https://wwww.google.com/search?q=hello+world';

// URL Object
const urlObj = new URL(urlString);

console.log(urlObj);

// format() - string format of the url
console.log(url.format(urlObj));

// import.meta.url - file URL
console.log(import.meta.url);

// fileURLToPath() - provides the path
console.log(url.fileURLToPath(import.meta.url));

// query params
console.log(urlObj.search);

const params = new URLSearchParams(urlObj.search);
console.log(params.get('q'));
params.append('limit', '5');
params.delete('limit');
console.log(params);