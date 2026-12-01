#!/usr/bin/env bash
# Product-grade transparent WebM overlays (9:16). Bundled MIT for Shaadi Moments.
set -euo pipefail
OUT="${1:-public/assets/overlays}"
mkdir -p "$OUT"
# 720×1280 — sharp on Reels preview; encodes in reasonable CI time
VP9="-c:v libvpx-vp9 -pix_fmt yuva420p -b:v 1.2M"
SIZE="720:1280"

gen() {
  local name="$1"
  shift
  echo "Generating $name…"
  ffmpeg -y "$@" $VP9 "$OUT/$name" 2>/dev/null
}

# Golden bokeh field (replaces childish star sparkle)
gen "bokeh-gold-cinematic.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=8,format=rgba" \
  -vf "geq=r='if(lt(random(1),pow(0.015+0.01*sin(2*PI*Y/180),2)),200+55*sin(2*PI*T+X/120),0)':g='if(lt(random(1),pow(0.015+0.01*sin(2*PI*Y/180),2)),160+40*sin(2*PI*T),0)':b='if(lt(random(1),pow(0.015+0.01*sin(2*PI*Y/180),2)),60,0)':a='if(lt(random(1),pow(0.015+0.01*sin(2*PI*Y/180),2)),120+80*sin(2*PI*T+Y/90),0)'"

gen "micro-glitter-field.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=6,format=rgba" \
  -vf "geq=r='if(lt(random(1),0.008),240,0)':g='if(lt(random(1),0.008),220,0)':b='if(lt(random(1),0.008),180,0)':a='if(lt(random(1),0.008),140*sin(2*PI*T*2+X/50)+115,0)'"

gen "romantic-bokeh-rose.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=7,format=rgba" \
  -vf "geq=r='if(lt(random(1),0.012),220+30*sin(2*PI*T),0)':g='if(lt(random(1),0.012),120+20*sin(2*PI*T+1),0)':b='if(lt(random(1),0.012),130,0)':a='if(lt(random(1),0.012),90+50*sin(2*PI*T+Y/100),0)'"

gen "rose-petal-drift.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=10,format=rgba" \
  -vf "geq=r='if(lt(random(1),0.006),200,0)':g='if(lt(random(1),0.006),80,0)':b='if(lt(random(1),0.006),100,0)':a='if(lt(random(1),0.006),70*sin(2*PI*(T*0.4+Y/400))+60,0)'"

gen "warm-light-leak.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=5,format=rgba" \
  -vf "geq=r='255*pow(clamp(1-((X-200+80*sin(2*PI*T))/(W*0.55)),0,1),2)*0.35':g='180*pow(clamp(1-((X-200+80*sin(2*PI*T))/(W*0.55)),0,1),2)*0.25':b='60*pow(clamp(1-((X-200+80*sin(2*PI*T))/(W*0.55)),0,1),2)*0.2':a='255*pow(clamp(1-((X-200+80*sin(2*PI*T))/(W*0.55)),0,1),2)*0.45'"

gen "cool-light-leak.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=5,format=rgba" \
  -vf "geq=r='80*pow(clamp(1-((W-X-200-60*sin(2*PI*T))/(W*0.5)),0,1),2)':g='140*pow(clamp(1-((W-X-200-60*sin(2*PI*T))/(W*0.5)),0,1),2)*0.5':b='255*pow(clamp(1-((W-X-200-60*sin(2*PI*T))/(W*0.5)),0,1),2)*0.35':a='200*pow(clamp(1-((W-X-200-60*sin(2*PI*T))/(W*0.5)),0,1),2)*0.4'"

gen "anamorphic-streak.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=4,format=rgba" \
  -vf "geq=r='255*pow(exp(-pow((Y-H*0.42)/40,2)),1)*0.4*sin(2*PI*T)':g='220*pow(exp(-pow((Y-H*0.42)/40,2)),1)*0.35*sin(2*PI*T)':b='160*pow(exp(-pow((Y-H*0.42)/40,2)),1)*0.3*sin(2*PI*T)':a='220*pow(exp(-pow((Y-H*0.42)/35,2)),1)*abs(sin(2*PI*T))'"

gen "soft-lens-flare.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=6,format=rgba" \
  -vf "geq=r='255*pow(exp(-((X-W*0.7)*(X-W*0.7)+(Y-H*0.25)*(Y-H*0.25))/80000),0.6)':g='200*pow(exp(-((X-W*0.7)*(X-W*0.7)+(Y-H*0.25)*(Y-H*0.25))/80000),0.6)':b='120*pow(exp(-((X-W*0.7)*(X-W*0.7)+(Y-H*0.25)*(Y-H*0.25))/80000),0.6)':a='180*pow(exp(-((X-W*0.7)*(X-W*0.7)+(Y-H*0.25)*(Y-H*0.25))/60000),0.7)*abs(sin(2*PI*T*0.5))'"

gen "curtain-reveal-left.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=3,format=rgba" \
  -vf "geq=a='if(lt(X,W*0.5*(1-min(T/2,1))),255,0)'"

gen "curtain-reveal-right.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=3,format=rgba" \
  -vf "geq=a='if(gt(X,W*(1-0.5*(1-min(T/2,1)))),255,0)'"

gen "film-grain-fine.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=8,format=rgba" \
  -vf "geq=r='128+random(32)':g='128+random(32)':b='128+random(32)':a='18+12*sin(2*PI*T)'"

gen "vignette-cinematic.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=1,format=rgba" \
  -vf "geq=a='80*pow((X-W/2)*(X-W/2)/(W*W*0.35)+(Y-H/2)*(Y-H/2)/(H*H*0.35),0.85)'"

gen "celebration-soft-bloom.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=8,format=rgba" \
  -vf "geq=r='if(lt(random(1),0.004+0.003*sin(6*PI*T)),255,0)':g='if(lt(random(1),0.004+0.003*sin(6*PI*T)),220,0)':b='if(lt(random(1),0.004+0.003*sin(6*PI*T)),160,0)':a='if(lt(random(1),0.004+0.003*sin(6*PI*T)),180,0)'"

gen "transition-light-sweep.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=2,format=rgba" \
  -vf "geq=r='255*pow(exp(-pow((X-W*min(T/1.5,1))/(W*0.08),2)),1)':g='240*pow(exp(-pow((X-W*min(T/1.5,1))/(W*0.08),2)),1)':b='200*pow(exp(-pow((X-W*min(T/1.5,1))/(W*0.08),2)),1)':a='200*pow(exp(-pow((X-W*min(T/1.5,1))/(W*0.08),2)),1)'"

gen "transition-flash-dissolve.webm" \
  -f lavfi -i "color=c=white@0.0:s=$SIZE:d=1.5,format=rgba" \
  -vf "geq=a='if(lt(T,0.2),255*T/0.2,if(lt(T,0.5),255,255*(1.5-T)/1.0))'"

gen "bg-amber-gradient-drift.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=12,format=rgba" \
  -vf "geq=r='40+20*sin(2*PI*T/6+Y/H*3)':g='30+15*sin(2*PI*T/8+Y/H*2)':b='25+10*sin(2*PI*T/5)':a='35+25*sin(2*PI*T/4+X/W*2)'"

gen "butterfly-dust-motes.webm" \
  -f lavfi -i "color=c=black@0.0:s=$SIZE:d=9,format=rgba" \
  -vf "geq=r='if(lt(random(1),0.005),200,0)':g='if(lt(random(1),0.005),190,0)':b='if(lt(random(1),0.005),170,0)':a='if(lt(random(1),0.005),60+40*sin(2*PI*(T+Y/200)),0)'"

echo "Done: $(ls -1 "$OUT"/*.webm 2>/dev/null | wc -l) overlays in $OUT"