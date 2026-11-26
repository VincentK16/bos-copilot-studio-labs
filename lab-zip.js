function crc32(b){var t=crc32.t,c,n,k,i;if(!t){t=crc32.t=new Uint32Array(256);for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c;}}c=-1;for(i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return (c^-1)>>>0;}
function makeZip(entries){var enc=new TextEncoder(),parts=[],central=[],off=0;
 entries.forEach(function(e){var nm=enc.encode(e.name),d=e.data,crc=crc32(d),h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,0,true);h.setUint16(12,33,true);
  h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nm,d);
  var c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,0,true);c.setUint16(14,33,true);
  c.setUint32(16,crc,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  central.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length;});
 var cs=0;central.forEach(function(p){cs+=p.length});var z=new DataView(new ArrayBuffer(22));z.setUint32(0,0x06054b50,true);z.setUint16(8,entries.length,true);z.setUint16(10,entries.length,true);z.setUint32(12,cs,true);z.setUint32(16,off,true);
 return parts.concat(central,[new Uint8Array(z.buffer)]);}
var FILES=["BOS Copilot Studio Practical Labs 1-3 - Escalate, Track and Remind.docx","Sample Client Onboarding and Service Desk Guide.docx","Service Desk Requests.xlsx","KYC Review Tracker.xlsx"];
document.getElementById("all").addEventListener("click",function(){var btn=this,msg=document.getElementById("msg");btn.disabled=true;msg.textContent="Preparing your zip…";
Promise.all(FILES.map(function(n){return fetch(encodeURIComponent(n)).then(function(r){if(!r.ok)throw new Error(n);return r.arrayBuffer()}).then(function(b){return {name:"BOS Lab Files/"+n,data:new Uint8Array(b)}})}))
.then(function(es){var url=URL.createObjectURL(new Blob(makeZip(es),{type:"application/zip"}));var a=document.createElement("a");a.href=url;a.download="BOS Lab Files.zip";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},5000);msg.textContent="Done. Check your Downloads folder for BOS Lab Files.zip.";})
.catch(function(){msg.textContent="Couldn't build the zip. Please download the files one at a time below.";})
.finally(function(){btn.disabled=false;});});
