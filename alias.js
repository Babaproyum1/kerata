const b=require("bedrock-protocol");const o = b.createClient;
b.createClient=a=>{const c=o(a);
c.prependListener("text",p=>{try{if(p&&typeof p.message==="string")p.message=p.message.replace(/\b(kereta|kerta|karata|keratta|kerate|keraata)\b/gi,"kerata")}catch(e){}});
return c};
