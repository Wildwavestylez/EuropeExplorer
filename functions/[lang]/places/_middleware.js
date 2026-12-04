import registry from "../../../data/geography/registry.json" assert { type: "json" };
import {destinationDiscoveryHtml} from "../../../functions/_lib/destination-discovery.js";

function htmlResponse(body, response) {
 const headers=new Headers(response.headers);
 headers.delete("content-length");
 headers.delete("content-encoding");
 headers.delete("etag");
 return new Response(body,{status:response.status,statusText:response.statusText,headers});
}

export async function onRequest(context) {
 const response=await context.next();
 const type=response.headers.get("content-type")||"";
 if(!response.ok||!type.includes("text/html")) return response;
 const url=new URL(context.request.url);
 const match=url.pathname.match(/^\/([a-z]{2})(\/places\/.*)$/);
 if(!match) return response;
 const [,lang,route]=match;
 const destination=registry.destinations.find(item=>item.route===route&&item.record_status==="active");
 if(!destination||!destination.supported_languages.includes(lang)) return response;
 const html=await response.text();
 if(!html.includes("</main>")||html.includes('id="destination-discovery"')||html.includes('id="west-bohemia-related"')) return htmlResponse(html,response);
 const section=await destinationDiscoveryHtml(lang,destination.id);
 if(!section) return htmlResponse(html,response);
 return htmlResponse(html.replace("</main>",section+"</main>"),response);
}
