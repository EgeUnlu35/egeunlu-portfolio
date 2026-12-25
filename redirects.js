// Sends www.egeunlu.dev to egeunlu.dev.
const worker = {
  fetch(request) {
    const url = new URL(request.url);
    return Response.redirect(`https://egeunlu.dev${url.pathname}${url.search}`, 308);
  },
};

export default worker;
