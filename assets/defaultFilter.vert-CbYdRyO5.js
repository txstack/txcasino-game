import{j as a,T as s}from"./canvasResolution-B2flVKfh.js";const x=new a;function c(o,n,i,u,r=!1,p){const e=x;e.minX=0,e.minY=0,e.maxX=o.width/u|0,e.maxY=o.height/u|0;const t=s.getOptimalTexture({width:e.width,height:e.height,resolution:u,autoGenerateMipmaps:r,scaleMode:p});return t.source.uploadMethodId="image",t.source.resource=o,t.source.alphaMode="premultiply-alpha-on-upload",t.frame.width=n/u,t.frame.height=i/u,t.source.emit("update",t.source),t.updateUvs(),t}var m=`in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition( void )
{
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0*uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;

    return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord( void )
{
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void)
{
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
}
`;export{c as g,m as v};
