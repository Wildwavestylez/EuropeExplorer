import registry from "../../../data/geography/registry.json" assert { type: "json" };
import {destinationDiscoveryHtml} from "../../../functions/_lib/destination-discovery.js";
import {localClusterDiscoveryHtml,localLandmarkDiscoveryHtml} from "../../../functions/_lib/local-cluster-discovery.js";
function htmlResponse(body,response){const headers=new Headers(response.headers);headers.delete("content-length");headers.delete("content-encoding");headers.delete("etag");return new Response(body,{status:response.status,statusText:response.statusText,headers});}
export async function onRequest(context){
 const response=await context.next(),type=response.headers.get("content-type")||"";
 if(!response.ok||!type.includes("text/html"))return response;
 const match=new URL(context.request.url).pathname.match(/^\/([a-z]{2})(\/places\/.*)$/);if(!match)return response;
 const [,lang,route]=match,destination=registry.destinations.find(item=>item.route===route&&item.record_status==="active");
 if(!destination||!destination.supported_languages.includes(lang))return response;
 let html=await response.text();if(!html.includes("</main>"))return htmlResponse(html,response);
 const hasGlobal=html.includes('id="destination-discovery"')||html.includes('id="west-bohemia-related"');
 const hasLocalCluster=html.includes('id="destination-local-cluster"')||html.includes('aria-label="Rome areas"')||html.includes('class="area-list"');
 const hasLocalLandmarks=html.includes('id="destination-local-landmarks"');
 const sections=[];
 const localSections=[];
 if(!hasLocalLandmarks){const landmarkSection=await localLandmarkDiscoveryHtml(lang,destination.id);if(landmarkSection)localSections.push(landmarkSection);}
 if(!hasLocalCluster){const areaSection=localClusterDiscoveryHtml(lang,destination.id);if(areaSection)localSections.push(areaSection);}
 if(localSections.length){
  const globalSectionIndex=html.search(/<section\b[^>]*\bid="destination-discovery"/);
  if(globalSectionIndex>=0)html=html.slice(0,globalSectionIndex)+localSections.join("")+html.slice(globalSectionIndex);
  else sections.push(...localSections);
 }
 if(!hasGlobal&&destination.discovery_scope!=="local_cluster"){const section=await destinationDiscoveryHtml(lang,destination.id);if(section)sections.push(section);}
 if(!sections.length)return htmlResponse(html,response);
 html=html.replace("</main>",sections.join("")+"</main>");return htmlResponse(html,response);
}
