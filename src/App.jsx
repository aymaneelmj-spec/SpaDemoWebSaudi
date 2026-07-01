import React, { useState, useEffect, useRef, useCallback } from 'react'
import SPA_DATA from './data.json'

function parseImagesFromDemoUrl(demoUrl) {
  try {
    const url = new URL(demoUrl)
    const imagesParam = url.searchParams.get('images')
    if (!imagesParam) return []
    return imagesParam.split(',').filter(Boolean).slice(0, 6)
  } catch { return [] }
}

function getSpaConfig() {
  const p = new URLSearchParams(window.location.search)
  const id = parseInt(p.get('id') ?? '0', 10)
  const entry = SPA_DATA[id] || SPA_DATA[0]
  const phone = entry.phone?.replace(/\D/g, '') || '966500000000'
  const waUrl = entry.whatsapp || ''
  let waNumber = phone
  try { waNumber = new URL(waUrl).pathname.replace('/', '') } catch {}
  const images = parseImagesFromDemoUrl(entry.demo_url || '')
  return { id, total: SPA_DATA.length, name: entry.name || 'Spa', phone, waNumber, city: entry.city || 'Riyadh', country: entry.country || 'Saudi Arabia', address: entry.address || '', niche: entry.niche || 'spa', images, whatsappUrl: waUrl }
}

const T = {
  ar: {
    nav: { home:'الرئيسية', services:'خدماتنا', gallery:'معرض', contact:'تواصل', book:'احجزي الآن' },
    hero: { tagline:'حيث يلتقي الجمال بالفخامة', cta:'احجزي جلستك', scroll:'اكتشفي المزيد' },
    services: { title:'خدماتنا المميزة', sub:'تجارب مصممة لتجديد روحك وجمالك' },
    gallery: { title:'معرضنا', sub:'لمحة من أجواء الفخامة والراحة' },
    contact: { title:'تواصلي معنا', call:'اتصلي بنا', address:'العنوان', hours:'ساعات العمل', hoursVal:'السبت – الخميس: ٩ ص – ١٠ م', social:'تابعينا' },
    booking: {
      title:'احجزي جلستك الآن', step1:'الخدمة', step2:'البيانات', step3:'الدفع', step4:'التأكيد',
      name:'الاسم الكامل', namePh:'أدخلي اسمك', date:'التاريخ', time:'الوقت', notes:'ملاحظات', notePh:'أي طلبات خاصة...',
      next:'التالي', back:'رجوع', confirmBook:'تأكيد الحجز',
      payInstr:'حوّلي المبلغ وارفعي صورة الإيصال للمتابعة',
      stcPay:'STC Pay', bankTransfer:'تحويل بنكي', mada:'مدى',
      uploadReceipt:'رفع إيصال الدفع', receiptUploaded:'تم رفع الإيصال ✅',
      whatsapp:'إرسال الحجز عبر واتساب', payWarning:'يجب رفع إيصال الدفع أولاً',
      success:'تم إرسال طلب الحجز! 🌸', successSub:'سنتواصل معك قريباً لتأكيد موعدك',
      selectPayMethod:'اختاري طريقة الدفع', chooseService:'اختاري خدمة للمتابعة',
    },
    chat: {
      ph:'اكتبي رسالتك...', 
      options:['📅 حجز موعد', '💰 الأسعار', '🕐 أوقات العمل', '📍 موقعنا'],
      greeting:'أهلاً! كيف يمكننا مساعدتك؟ 🌸',
      answers:{'0':'اضغطي "احجزي الآن" لبدء الحجز 😊','1':'أسعارنا تبدأ من ١٨٠ ريال حسب الخدمة','2':'نعمل السبت–الخميس ٩ ص حتى ١٠ م','3':'أرسلي لنا وسنرسل الموقع 📍'}
    },
    footer:{ rights:'جميع الحقوق محفوظة' },
    marquee:['✦ خبراء معتمدون', '✦ منتجات فاخرة', '✦ تجربة لا تُنسى', '✦ حجز مسبق', '✦ أعلى معايير الجودة'],
    followUs: 'تابعينا على',
  },
  en: {
    nav: { home:'Home', services:'Services', gallery:'Gallery', contact:'Contact', book:'Book Now' },
    hero: { tagline:'Where Beauty Meets Luxury', cta:'Book Your Session', scroll:'Discover More' },
    services: { title:'Our Premium Services', sub:'Crafted experiences to renew your beauty and spirit' },
    gallery: { title:'Gallery', sub:'A glimpse of our luxury atmosphere' },
    contact: { title:'Contact Us', call:'Call Us', address:'Address', hours:'Working Hours', hoursVal:'Sat – Thu: 9 AM – 10 PM', social:'Follow Us' },
    booking: {
      title:'Book Your Session', step1:'Service', step2:'Details', step3:'Payment', step4:'Confirm',
      name:'Full Name', namePh:'Enter your name', date:'Date', time:'Time', notes:'Notes', notePh:'Any special requests...',
      next:'Next', back:'Back', confirmBook:'Confirm Booking',
      payInstr:'Transfer the amount and upload your receipt to proceed',
      stcPay:'STC Pay', bankTransfer:'Bank Transfer', mada:'Mada',
      uploadReceipt:'Upload Payment Receipt', receiptUploaded:'Receipt Uploaded ✅',
      whatsapp:'Send Booking via WhatsApp', payWarning:'Please upload your receipt first',
      success:'Booking Request Sent! 🌸', successSub:'We will contact you soon to confirm',
      selectPayMethod:'Select Payment Method', chooseService:'Select a service to continue',
    },
    chat: {
      ph:'Type your message...',
      options:['📅 Book appointment', '💰 Prices', '🕐 Working hours', '📍 Location'],
      greeting:'Welcome! How can we help you today? 🌸',
      answers:{'0':'Click "Book Now" to start booking 😊','1':'Prices start from 180 SAR depending on service','2':'We work Sat–Thu 9 AM to 10 PM','3':'Send us a message and we\'ll share our location 📍'}
    },
    footer:{ rights:'All rights reserved' },
    marquee:['✦ Certified Experts', '✦ Premium Products', '✦ Unforgettable Experience', '✦ Pre-booking', '✦ Highest Standards'],
    followUs: 'Follow us on',
  }
}

const SERVICES = [
  { id:1, icon:'💅', nameAr:'مانيكير وباديكير', nameEn:'Manicure & Pedicure', descAr:'عناية فائقة بالأظافر والتصميم', descEn:'Premium nail care & artistic design', price:180 },
  { id:2, icon:'✂️', nameAr:'قص وتصفيف الشعر', nameEn:'Cut & Styling', descAr:'قصات عصرية بأيدٍ خبيرة محترفة', descEn:'Trendy cuts with expert hands', price:250 },
  { id:3, icon:'🌸', nameAr:'جلسة فيشيال', nameEn:'Facial Treatment', descAr:'بشرة مشرقة بأحدث التقنيات', descEn:'Glowing skin with modern techniques', price:320 },
  { id:4, icon:'💇', nameAr:'صبغ وهايلايت', nameEn:'Color & Highlights', descAr:'ألوان مميزة تعكس شخصيتك', descEn:'Signature colors that reflect you', price:400 },
  { id:5, icon:'💆', nameAr:'مساج استرخاء', nameEn:'Relaxation Massage', descAr:'استرخاء عميق يذيب التعب', descEn:'Deep relaxation, melt away fatigue', price:300 },
  { id:6, icon:'✨', nameAr:'باقة العروس الذهبية', nameEn:'Bridal Gold Package', descAr:'لأجمل يوم في حياتك', descEn:'For the most beautiful day of your life', price:1200 },
]

// ─── CURSOR GLOW ──────────────────────────────────────────────────────────
function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    const move = e => { if (ref.current) { ref.current.style.left = e.clientX+'px'; ref.current.style.top = e.clientY+'px' } }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return <div ref={ref} style={{position:'fixed',width:360,height:360,borderRadius:'50%',background:'radial-gradient(circle,rgba(201,169,110,.05) 0%,transparent 70%)',pointerEvents:'none',zIndex:0,transform:'translate(-50%,-50%)',transition:'left .12s ease,top .12s ease'}} />
}

// ─── PARTICLES ────────────────────────────────────────────────────────────
function ParticleCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current; if (!c) return
    const ctx = c.getContext('2d')
    let W = c.width = window.innerWidth, H = c.height = window.innerHeight
    const pts = Array.from({length:65}, () => ({ x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.6+.3, dx:(Math.random()-.5)*.22, dy:-Math.random()*.38-.08, a:Math.random()*.45+.1, pulse:Math.random()*Math.PI*2 }))
    let raf, t=0
    function draw() {
      ctx.clearRect(0,0,W,H); t+=.01
      pts.forEach(p => {
        ctx.globalAlpha = p.a*(.7+.3*Math.sin(t+p.pulse))
        ctx.fillStyle = '#C9A96E'
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill()
        p.x+=p.dx; p.y+=p.dy
        if(p.y<-5){p.y=H+5;p.x=Math.random()*W}
        if(p.x<0)p.x=W; if(p.x>W)p.x=0
      })
      ctx.globalAlpha=1; raf=requestAnimationFrame(draw)
    }
    draw()
    const resize=()=>{W=c.width=window.innerWidth;H=c.height=window.innerHeight}
    window.addEventListener('resize',resize)
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize)}
  },[])
  return <canvas ref={ref} style={{position:'fixed',top:0,left:0,pointerEvents:'none',zIndex:0,opacity:.65}} />
}

// ─── SCROLL REVEAL ────────────────────────────────────────────────────────
function useReveal() {
  const ref=useRef(null); const [v,setV]=useState(false)
  useEffect(()=>{ const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);o.disconnect()}},{threshold:.1}); if(ref.current)o.observe(ref.current); return()=>o.disconnect() },[])
  return [ref,v]
}
function Reveal({children,delay=0,dir='up',style}) {
  const [ref,v]=useReveal()
  const a={up:'fadeInUp',left:'fadeInLeft',right:'fadeInRight'}[dir]
  return <div ref={ref} style={{opacity:v?1:0,animation:v?`${a} .7s ease ${delay}s both`:'none',...style}}>{children}</div>
}

// ─── GOLD DIVIDER ─────────────────────────────────────────────────────────
function GoldDiv() {
  const [ref,v]=useReveal()
  return <div ref={ref} style={{display:'flex',alignItems:'center',gap:12,margin:'18px 0'}}>
    <div style={{flex:1,height:1,background:'linear-gradient(to left,#C9A96E,transparent)',transition:'all 1.2s',opacity:v?1:0}} />
    <div style={{width:6,height:6,background:'#C9A96E',transform:'rotate(45deg)',flexShrink:0,transition:'opacity .8s .3s',opacity:v?1:0}} />
    <div style={{flex:1,height:1,background:'linear-gradient(to right,#C9A96E,transparent)',transition:'all 1.2s',opacity:v?1:0}} />
  </div>
}

function Lbl({children}) { return <span style={{fontSize:10,letterSpacing:4,textTransform:'uppercase',color:'#C9A96E',fontFamily:'Inter,sans-serif',fontWeight:600}}>{children}</span> }

// ─── HERO SLIDESHOW ───────────────────────────────────────────────────────
function HeroSlideshow({images}) {
  const [curr,setCurr]=useState(0)
  const imgs=images.length>0?images:[]
  useEffect(()=>{ if(imgs.length<2)return; const t=setInterval(()=>setCurr(c=>(c+1)%imgs.length),4500); return()=>clearInterval(t) },[imgs.length])
  if(!imgs.length) return (
    <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 30% 50%,rgba(201,169,110,.1) 0%,transparent 60%),linear-gradient(180deg,#0A0A0F,#12121A 50%,#0A0A0F)'}}>
      <div style={{position:'absolute',top:'20%',left:'10%',width:300,height:300,borderRadius:'50%',border:'1px solid rgba(201,169,110,.08)',animation:'rotateGold 30s linear infinite'}} />
      <div style={{position:'absolute',bottom:'20%',right:'8%',width:180,height:180,borderRadius:'50%',border:'1px solid rgba(201,169,110,.12)',animation:'rotateGold 20s linear infinite reverse'}} />
    </div>
  )
  return (
    <div style={{position:'absolute',inset:0,overflow:'hidden'}}>
      {imgs.map((src,i)=>(
        <div key={i} style={{position:'absolute',inset:0,transition:'opacity 1.5s ease',opacity:i===curr?1:0,backgroundImage:`url(${src})`,backgroundSize:'cover',backgroundPosition:'center'}}>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,rgba(10,10,15,.25) 0%,rgba(10,10,15,.7) 55%,#0A0A0F 100%)'}} />
        </div>
      ))}
      {imgs.length>1 && (
        <div style={{position:'absolute',bottom:88,left:'50%',transform:'translateX(-50%)',display:'flex',gap:7,zIndex:2}}>
          {imgs.map((_,i)=><button key={i} onClick={()=>setCurr(i)} style={{width:i===curr?18:6,height:6,borderRadius:3,background:i===curr?'#C9A96E':'rgba(201,169,110,.3)',border:'none',cursor:'pointer',transition:'all .4s',padding:0}} />)}
        </div>
      )}
    </div>
  )
}

// ─── BOOKING MODAL ────────────────────────────────────────────────────────
function BookingModal({lang,config,onClose}) {
  const t=T[lang].booking, isRTL=lang==='ar'
  const [step,setStep]=useState(1)
  const [sel,setSel]=useState(null)
  const [form,setForm]=useState({name:'',date:'',time:'',notes:''})
  const [payM,setPayM]=useState(null)
  const [receipt,setReceipt]=useState(null)
  const [warn,setWarn]=useState(false)
  const [sent,setSent]=useState(false)
  const svc=SERVICES.find(s=>s.id===sel)
  const ff=isRTL?'Tajawal,sans-serif':'Inter,sans-serif'

  function buildMsg() {
    if(isRTL) return encodeURIComponent(`🌸 *طلب حجز جديد – ${config.name.split('/')[0].split('|')[0].trim()}*\n\n👤 الاسم: ${form.name}\n💇 الخدمة: ${svc?.nameAr}\n💰 المبلغ: ${svc?.price} ريال\n📅 التاريخ: ${form.date}\n⏰ الوقت: ${form.time}\n💳 الدفع: ${payM}\n📝 ملاحظات: ${form.notes||'—'}\n\n✅ تم الدفع مسبقاً`)
    return encodeURIComponent(`🌸 *New Booking – ${config.name.split('/')[0].split('|')[0].trim()}*\n\n👤 Name: ${form.name}\n💇 Service: ${svc?.nameEn}\n💰 Amount: ${svc?.price} SAR\n📅 Date: ${form.date}\n⏰ Time: ${form.time}\n💳 Payment: ${payM}\n📝 Notes: ${form.notes||'—'}\n\n✅ Payment made in advance`)
  }

  function tw() { setWarn(true); setTimeout(()=>setWarn(false),800) }
  function send() { if(!receipt){tw();return}; window.open(`https://wa.me/${config.waNumber}?text=${buildMsg()}`,'_blank'); setSent(true) }

  // shared input style
  const inp={width:'100%',padding:'13px 15px',borderRadius:10,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.1)',color:'#F5F0E8',fontSize:14,outline:'none',fontFamily:ff,boxSizing:'border-box',transition:'border-color .2s'}

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.85)',backdropFilter:'blur(12px)',zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center',padding:'16px',animation:'fadeInOverlay .3s ease'}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
      <div style={{background:'linear-gradient(145deg,#111118,#181824)',border:'1px solid rgba(201,169,110,.22)',borderRadius:22,width:'100%',maxWidth:520,maxHeight:'90vh',overflowY:'auto',position:'relative',boxShadow:'0 30px 80px rgba(0,0,0,.9),inset 0 1px 0 rgba(201,169,110,.12)'}} dir={isRTL?'rtl':'ltr'}>

        {/* ── HEADER ── */}
        <div style={{padding:'22px 22px 0',borderBottom:'1px solid rgba(201,169,110,.1)',paddingBottom:16,position:'sticky',top:0,background:'linear-gradient(145deg,#111118,#181824)',zIndex:10,borderRadius:'22px 22px 0 0'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
            <div>
              <Lbl>{isRTL?'حجز':'BOOKING'}</Lbl>
              <h2 style={{fontSize:18,fontFamily:isRTL?'Tajawal':'Playfair Display',marginTop:5,color:'#F5F0E8',fontWeight:700}}>{t.title}</h2>
            </div>
            <button onClick={onClose} style={{background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.1)',color:'#A09880',width:32,height:32,borderRadius:'50%',cursor:'pointer',fontSize:14,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginTop:2,transition:'all .2s'}} onMouseEnter={e=>{e.currentTarget.style.background='rgba(201,169,110,.2)';e.currentTarget.style.color='#C9A96E'}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.08)';e.currentTarget.style.color='#A09880'}}>✕</button>
          </div>
          {/* Step bar */}
          <div style={{display:'flex',gap:6,marginTop:16,alignItems:'flex-end'}}>
            {[t.step1,t.step2,t.step3,t.step4].map((s,i)=>(
              <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:5}}>
                <div style={{width:'100%',height:3,borderRadius:2,background:i<step?'linear-gradient(90deg,#C9A96E,#E8C98A)':'rgba(201,169,110,.12)',transition:'background .5s'}} />
                <span style={{fontSize:9,color:i<step?'#C9A96E':'#444',letterSpacing:.3,textAlign:'center',whiteSpace:'nowrap'}}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div style={{padding:22}}>

          {/* STEP 1: Choose service */}
          {step===1 && !sent && (
            <div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:14}}>
                {SERVICES.map(s=>(
                  <button key={s.id} onClick={()=>setSel(s.id)} style={{
                    background:sel===s.id?'rgba(201,169,110,.15)':'rgba(255,255,255,.025)',
                    border:`1.5px solid ${sel===s.id?'#C9A96E':'rgba(255,255,255,.07)'}`,
                    borderRadius:14,padding:'14px 12px',cursor:'pointer',
                    textAlign:isRTL?'right':'left',color:'#F5F0E8',transition:'all .2s',
                    position:'relative',overflow:'hidden'
                  }}>
                    {sel===s.id && <div style={{position:'absolute',inset:0,background:'radial-gradient(circle at 80% 20%,rgba(201,169,110,.08),transparent 60%)'}} />}
                    <div style={{fontSize:26,marginBottom:8}}>{s.icon}</div>
                    <div style={{fontSize:13,fontWeight:600,color:sel===s.id?'#E8C98A':'#E0D8CC',lineHeight:1.3,marginBottom:6}}>{isRTL?s.nameAr:s.nameEn}</div>
                    <div style={{display:'flex',alignItems:'center',gap:4}}>
                      <span style={{fontSize:16,fontWeight:700,color:'#C9A96E'}}>{s.price}</span>
                      <span style={{fontSize:11,color:'#A09880'}}>{isRTL?'ر.س':'SAR'}</span>
                    </div>
                  </button>
                ))}
              </div>
              {!sel && <p style={{fontSize:12,color:'#666',textAlign:'center',marginBottom:12}}>{t.chooseService}</p>}
              <button disabled={!sel} onClick={()=>setStep(2)} style={{width:'100%',padding:'14px',borderRadius:12,background:sel?'linear-gradient(135deg,#C9A96E,#E8C98A)':'rgba(255,255,255,.06)',border:'none',color:sel?'#0A0A0F':'#555',fontWeight:sel?700:400,cursor:sel?'pointer':'default',fontFamily:ff,fontSize:14,transition:'all .3s',boxShadow:sel?'0 4px 20px rgba(201,169,110,.35)':'none'}}>
                {t.next} →
              </button>
            </div>
          )}

          {/* STEP 2: Details */}
          {step===2 && !sent && (
            <div style={{display:'flex',flexDirection:'column',gap:14}}>
              {svc && (
                <div style={{background:'rgba(201,169,110,.07)',border:'1px solid rgba(201,169,110,.18)',borderRadius:12,padding:'12px 14px',display:'flex',alignItems:'center',gap:12}}>
                  <span style={{fontSize:24,flexShrink:0}}>{svc.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:600,color:'#C9A96E'}}>{isRTL?svc.nameAr:svc.nameEn}</div>
                    <div style={{fontSize:12,color:'#A09880',marginTop:2}}>{svc.price} {isRTL?'ر.س':'SAR'}</div>
                  </div>
                  <button onClick={()=>{setSel(null);setStep(1)}} style={{background:'none',border:'none',color:'#666',cursor:'pointer',fontSize:13,padding:4}}>{isRTL?'تغيير':'Change'}</button>
                </div>
              )}
              {[{k:'name',l:t.name,ph:t.namePh,type:'text'},{k:'date',l:t.date,ph:'',type:'date'},{k:'time',l:t.time,ph:'',type:'time'}].map(f=>(
                <div key={f.k}>
                  <label style={{fontSize:11,color:'#888',display:'block',marginBottom:6,letterSpacing:.8,fontFamily:ff}}>{f.l}</label>
                  <input type={f.type} placeholder={f.ph} value={form[f.k]}
                    onChange={e=>setForm(p=>({...p,[f.k]:e.target.value}))}
                    onFocus={e=>e.target.style.borderColor='rgba(201,169,110,.5)'}
                    onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'}
                    style={inp} />
                </div>
              ))}
              <div>
                <label style={{fontSize:11,color:'#888',display:'block',marginBottom:6,letterSpacing:.8,fontFamily:ff}}>{t.notes}</label>
                <textarea rows={2} placeholder={t.notePh} value={form.notes} onChange={e=>setForm(p=>({...p,notes:e.target.value}))} style={{...inp,resize:'none'}} />
              </div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:10}}>
                <button onClick={()=>setStep(1)} style={{padding:'13px',borderRadius:10,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.08)',color:'#888',cursor:'pointer',fontFamily:ff,fontSize:13}}>← {t.back}</button>
                <button disabled={!form.name||!form.date||!form.time} onClick={()=>setStep(3)} style={{padding:'13px',borderRadius:10,background:form.name&&form.date&&form.time?'linear-gradient(135deg,#C9A96E,#E8C98A)':'rgba(255,255,255,.06)',border:'none',color:form.name&&form.date&&form.time?'#0A0A0F':'#555',fontWeight:700,cursor:form.name&&form.date&&form.time?'pointer':'default',fontFamily:ff,fontSize:14,transition:'all .3s'}}>
                  {t.next} →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment */}
          {step===3 && !sent && (
            <div style={{display:'flex',flexDirection:'column',gap:14}}>
              <div style={{textAlign:'center',padding:'8px 0 4px'}}>
                <div style={{fontSize:38,fontWeight:800,color:'#C9A96E',fontFamily:'Playfair Display,serif',lineHeight:1}}>{svc?.price}</div>
                <div style={{fontSize:13,color:'#A09880',marginTop:4}}>{isRTL?'ر.س':'SAR'} — {isRTL?svc?.nameAr:svc?.nameEn}</div>
              </div>
              <p style={{fontSize:12,color:'#888',textAlign:'center',lineHeight:1.6,background:'rgba(255,255,255,.03)',padding:'10px 14px',borderRadius:10,border:'1px solid rgba(255,255,255,.06)'}}>{t.payInstr}</p>
              <div>
                <p style={{fontSize:10,color:'#666',letterSpacing:2,marginBottom:10,textTransform:'uppercase',fontFamily:'Inter,sans-serif'}}>{t.selectPayMethod}</p>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:8}}>
                  {[{id:'stc',l:t.stcPay,icon:'📱'},{id:'mada',l:t.mada,icon:'💳'},{id:'bank',l:t.bankTransfer,icon:'🏦'}].map(m=>(
                    <button key={m.id} onClick={()=>setPayM(m.l)} style={{padding:'13px 6px',borderRadius:12,cursor:'pointer',textAlign:'center',background:payM===m.l?'rgba(201,169,110,.14)':'rgba(255,255,255,.03)',border:`1.5px solid ${payM===m.l?'#C9A96E':'rgba(255,255,255,.07)'}`,color:'#F5F0E8',fontSize:11,transition:'all .2s',fontFamily:ff}}>
                      <div style={{fontSize:22,marginBottom:5}}>{m.icon}</div>
                      <div>{m.l}</div>
                    </button>
                  ))}
                </div>
              </div>
              {payM && (
                <div style={{background:'rgba(201,169,110,.06)',border:'1px solid rgba(201,169,110,.18)',borderRadius:12,padding:'12px 14px',fontSize:13,textAlign:'center'}}>
                  {payM===t.stcPay && <><div style={{color:'#A09880',marginBottom:4}}>{isRTL?'أرسلي على STC Pay:':'Send via STC Pay to:'}</div><div style={{color:'#C9A96E',fontWeight:700,fontSize:16}}>+{config.phone}</div></>}
                  {payM===t.mada && <><div style={{color:'#A09880',marginBottom:4}}>{isRTL?'رقم الحساب مدى:':'Mada Account:'}</div><div style={{color:'#C9A96E',fontWeight:700,fontSize:14}}>+{config.phone}</div></>}
                  {payM===t.bankTransfer && <><div style={{color:'#A09880',marginBottom:4}}>{isRTL?'رقم الجوال للتحويل:':'Transfer to phone:'}</div><div style={{color:'#C9A96E',fontWeight:700,fontSize:16}}>+{config.phone}</div></>}
                </div>
              )}
              <label style={{display:'flex',alignItems:'center',gap:10,padding:'14px 16px',borderRadius:12,cursor:'pointer',background:receipt?'rgba(139,195,74,.07)':'rgba(255,255,255,.03)',border:`1.5px dashed ${receipt?'#8BC34A':warn?'#FF6B6B':'rgba(201,169,110,.3)'}`,transition:'all .3s',animation:warn?'shakeWarn .4s ease':'none'}}>
                <input type="file" accept="image/*,application/pdf" style={{display:'none'}} onChange={e=>setReceipt(e.target.files[0])} />
                <span style={{fontSize:20,flexShrink:0}}>{receipt?'✅':'📎'}</span>
                <div>
                  <div style={{fontSize:13,color:receipt?'#8BC34A':'#A09880',fontWeight:receipt?600:400}}>{receipt?t.receiptUploaded:t.uploadReceipt}</div>
                  {receipt && <div style={{fontSize:11,color:'#666',marginTop:2}}>{receipt.name?.slice(0,30)}</div>}
                </div>
              </label>
              {warn && <div style={{padding:'10px 14px',background:'rgba(255,107,107,.1)',border:'1px solid rgba(255,107,107,.25)',borderRadius:8,color:'#FF6B6B',fontSize:12,textAlign:'center'}}>⚠️ {t.payWarning}</div>}
              <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:10}}>
                <button onClick={()=>setStep(2)} style={{padding:'13px',borderRadius:10,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.08)',color:'#888',cursor:'pointer',fontFamily:ff,fontSize:13}}>← {t.back}</button>
                <button onClick={()=>{if(!receipt){tw();return}setStep(4)}} style={{padding:'13px',borderRadius:10,background:receipt?'linear-gradient(135deg,#C9A96E,#E8C98A)':'rgba(255,255,255,.06)',border:'none',color:receipt?'#0A0A0F':'#555',fontWeight:700,cursor:'pointer',fontFamily:ff,fontSize:14,transition:'all .3s'}}>
                  {t.confirmBook} →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Send */}
          {step===4 && !sent && (
            <div style={{display:'flex',flexDirection:'column',gap:14}}>
              <div style={{textAlign:'center',paddingTop:4}}>
                <div style={{fontSize:44,animation:'float 2s ease-in-out infinite'}}>🎉</div>
                <p style={{color:'#A09880',fontSize:13,marginTop:10,lineHeight:1.7}}>{isRTL?'راجعي تفاصيل حجزك ثم أرسليه عبر واتساب:':'Review your booking and send via WhatsApp:'}</p>
              </div>
              <div style={{background:'rgba(201,169,110,.05)',borderRadius:14,padding:16,border:'1px solid rgba(201,169,110,.12)'}} dir={isRTL?'rtl':'ltr'}>
                {[[isRTL?'👤 الاسم':'👤 Name',form.name],[isRTL?'💇 الخدمة':'💇 Service',isRTL?svc?.nameAr:svc?.nameEn],[isRTL?'📅 التاريخ':'📅 Date',form.date],[isRTL?'⏰ الوقت':'⏰ Time',form.time],[isRTL?'💰 المبلغ':'💰 Amount',`${svc?.price} ${isRTL?'ر.س':'SAR'}`],[isRTL?'💳 الدفع':'💳 Payment',payM]].map(([k,v])=>(
                  <div key={k} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'7px 0',borderBottom:'1px solid rgba(255,255,255,.04)',fontSize:12}}>
                    <span style={{color:'#777'}}>{k}</span>
                    <span style={{color:'#E0D8CC',fontWeight:500}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{fontSize:11,color:'#8BC34A',textAlign:'center'}}>✅ {isRTL?'تم رفع إيصال الدفع':'Payment receipt uploaded'}</div>
              <button onClick={send} style={{width:'100%',padding:'15px',borderRadius:14,background:'linear-gradient(135deg,#25D366,#128C7E)',border:'none',color:'#fff',fontWeight:700,fontSize:15,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:10,fontFamily:ff,boxShadow:'0 8px 28px rgba(37,211,102,.3)',transition:'all .25s'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 12px 36px rgba(37,211,102,.45)'}} onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 28px rgba(37,211,102,.3)'}}>
                <span style={{fontSize:20}}>💬</span> {t.whatsapp}
              </button>
            </div>
          )}

          {/* SUCCESS */}
          {sent && (
            <div style={{textAlign:'center',padding:'24px 0'}}>
              <div style={{fontSize:58,animation:'float 2s ease-in-out infinite'}}>🌸</div>
              <h3 style={{fontSize:20,color:'#C9A96E',marginTop:14,fontFamily:isRTL?'Tajawal':'Playfair Display'}}>{t.success}</h3>
              <p style={{color:'#888',marginTop:8,fontSize:13,lineHeight:1.7}}>{t.successSub}</p>
              <button onClick={onClose} style={{marginTop:20,padding:'12px 32px',borderRadius:12,background:'linear-gradient(135deg,#C9A96E,#E8C98A)',border:'none',color:'#0A0A0F',fontWeight:700,cursor:'pointer',fontFamily:ff,fontSize:14}}>
                {isRTL?'إغلاق':'Close'} ✓
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── CHAT ─────────────────────────────────────────────────────────────────
function Chat({lang,config,onBook}) {
  const t=T[lang].chat, isRTL=lang==='ar'
  const [open,setOpen]=useState(false)
  const [msgs,setMsgs]=useState([{from:'bot',text:t.greeting}])
  const [inp,setInp]=useState('')
  const [opts,setOpts]=useState(true)
  const endRef=useRef(null)
  const salonName=config.name.split('/')[0].split('|')[0].trim().slice(0,22)
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:'smooth'})},[msgs])
  function opt(i) {
    setMsgs(p=>[...p,{from:'user',text:t.options[i]}]); setOpts(false)
    setTimeout(()=>{if(i===0){onBook();setOpen(false);return}; setMsgs(p=>[...p,{from:'bot',text:t.answers[String(i)]}]); setTimeout(()=>setOpts(true),300)},500)
  }
  function send() {
    if(!inp.trim())return; setMsgs(p=>[...p,{from:'user',text:inp}]); setInp(''); setOpts(false)
    setTimeout(()=>{setMsgs(p=>[...p,{from:'bot',text:isRTL?'شكراً لتواصلك! سنرد عليك قريباً 🌸':'Thanks! We\'ll reply soon 🌸'}]); setTimeout(()=>setOpts(true),300)},600)
  }
  return (
    <div style={{position:'fixed',bottom:24,right:24,zIndex:1500}}>
      {!open && <button onClick={()=>setOpen(true)} style={{width:56,height:56,borderRadius:'50%',border:'none',cursor:'pointer',background:'linear-gradient(135deg,#C9A96E,#A07840)',boxShadow:'0 4px 22px rgba(201,169,110,.5)',animation:'pulse-gold 2.5s infinite',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22}}>💬</button>}
      {open && (
        <div style={{width:290,background:'#111118',border:'1px solid rgba(201,169,110,.2)',borderRadius:18,overflow:'hidden',boxShadow:'0 16px 50px rgba(0,0,0,.8)',animation:'scaleIn .25s ease',transformOrigin:'bottom right'}} dir={isRTL?'rtl':'ltr'}>
          <div style={{background:'linear-gradient(135deg,#C9A96E,#A07840)',padding:'12px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div style={{width:32,height:32,borderRadius:'50%',background:'rgba(255,255,255,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14}}>🌸</div>
              <div><div style={{fontWeight:700,color:'#fff',fontSize:12,maxWidth:140,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{salonName}</div><div style={{fontSize:9,color:'rgba(255,255,255,.8)',display:'flex',alignItems:'center',gap:3}}><span style={{width:5,height:5,borderRadius:'50%',background:'#4CAF50',display:'inline-block'}} />{isRTL?'متصلون الآن':'Online'}</div></div>
            </div>
            <button onClick={()=>setOpen(false)} style={{background:'none',border:'none',color:'rgba(255,255,255,.8)',cursor:'pointer',fontSize:15,padding:'0 2px'}}>✕</button>
          </div>
          <div style={{height:210,overflowY:'auto',padding:12,display:'flex',flexDirection:'column',gap:8}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{display:'flex',justifyContent:m.from==='user'?(isRTL?'flex-start':'flex-end'):(isRTL?'flex-end':'flex-start')}}>
                <div style={{maxWidth:'80%',padding:'8px 11px',borderRadius:m.from==='bot'?'4px 12px 12px 12px':'12px 4px 12px 12px',background:m.from==='bot'?'rgba(201,169,110,.09)':'linear-gradient(135deg,#C9A96E,#A07840)',color:'#F5F0E8',fontSize:12,lineHeight:1.5,border:m.from==='bot'?'1px solid rgba(201,169,110,.15)':'none'}}>{m.text}</div>
              </div>
            ))}
            {opts && <div style={{display:'flex',flexWrap:'wrap',gap:5,marginTop:2}}>
              {t.options.map((o,i)=><button key={i} onClick={()=>opt(i)} style={{padding:'5px 10px',borderRadius:18,background:'rgba(201,169,110,.07)',border:'1px solid rgba(201,169,110,.22)',color:'#C9A96E',fontSize:11,cursor:'pointer',fontFamily:isRTL?'Tajawal':'Inter',transition:'all .2s'}}>{o}</button>)}
            </div>}
            <div ref={endRef} />
          </div>
          <div style={{padding:'8px 12px',borderTop:'1px solid rgba(255,255,255,.05)',display:'flex',gap:7}}>
            <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder={t.ph} style={{flex:1,background:'rgba(255,255,255,.05)',border:'1px solid rgba(255,255,255,.08)',borderRadius:8,padding:'7px 10px',color:'#F5F0E8',fontSize:11.5,outline:'none',fontFamily:isRTL?'Tajawal':'Inter'}} />
            <button onClick={send} style={{padding:'7px 12px',borderRadius:8,background:'#C9A96E',border:'none',color:'#0A0A0F',fontWeight:700,cursor:'pointer',fontSize:12}}>↑</button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────
function Navbar({lang,setLang,config,onBook,scrolled}) {
  const t=T[lang].nav, isRTL=lang==='ar'
  const [menu,setMenu]=useState(false)
  const ff=isRTL?'Tajawal,sans-serif':'Inter,sans-serif'
  const name=config.name.split('/')[0].split('|')[0].trim().slice(0,22)

  return (
    <nav dir={isRTL?'rtl':'ltr'} style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,background:scrolled?'rgba(10,10,15,.96)':'transparent',backdropFilter:scrolled?'blur(20px)':'none',borderBottom:scrolled?'1px solid rgba(201,169,110,.1)':'none',padding:'14px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',transition:'all .4s ease',animation:'slideDown .6s ease'}}>
      {/* Logo */}
      <div style={{display:'flex',alignItems:'center',gap:10,minWidth:0}}>
        <div style={{width:36,height:36,borderRadius:'50%',background:'linear-gradient(135deg,#C9A96E,#A07840)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:15,flexShrink:0}}>🌸</div>
        <div style={{minWidth:0}}>
          <div style={{fontFamily:isRTL?'Tajawal':'Playfair Display',fontSize:14,fontWeight:700,color:'#C9A96E',lineHeight:1.2,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',maxWidth:160}}>{name}</div>
          <div style={{fontSize:9,color:'#6b6b7a',letterSpacing:1,marginTop:1}}>{'🇸🇦 Saudi Arabia'}</div>
        </div>
      </div>

      {/* Desktop nav */}
      <div className="desk-nav" style={{display:'flex',alignItems:'center',gap:22}}>
        {['home','services','gallery','contact'].map(k=>(
          <a key={k} href={`#${k}`} style={{color:'#A09880',textDecoration:'none',fontSize:12.5,fontFamily:ff,transition:'color .2s',letterSpacing:.3}} onMouseEnter={e=>e.target.style.color='#C9A96E'} onMouseLeave={e=>e.target.style.color='#A09880'}>{t[k]}</a>
        ))}
      </div>

      {/* Right controls */}
      <div style={{display:'flex',alignItems:'center',gap:8,flexShrink:0}}>
        {/* Language */}
        <button onClick={()=>setLang(lang==='ar'?'en':'ar')} style={{padding:'6px 13px',borderRadius:20,background:'rgba(201,169,110,.08)',border:'1px solid rgba(201,169,110,.25)',color:'#C9A96E',cursor:'pointer',fontSize:11,fontWeight:700,letterSpacing:.5,transition:'all .2s',flexShrink:0}} onMouseEnter={e=>{e.currentTarget.style.background='rgba(201,169,110,.18)'}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(201,169,110,.08)'}}>
          {lang==='ar'?'EN':'عر'}
        </button>
        {/* Book button */}
        <button onClick={onBook} className="book-btn" style={{padding:'9px 20px',borderRadius:25,background:'linear-gradient(135deg,#C9A96E,#E8C98A)',border:'none',color:'#0A0A0F',fontWeight:700,cursor:'pointer',fontSize:12.5,fontFamily:ff,boxShadow:'0 4px 16px rgba(201,169,110,.3)',transition:'all .25s',flexShrink:0,whiteSpace:'nowrap'}} onMouseEnter={e=>{e.currentTarget.style.boxShadow='0 8px 28px rgba(201,169,110,.5)';e.currentTarget.style.transform='translateY(-1px)'}} onMouseLeave={e=>{e.currentTarget.style.boxShadow='0 4px 16px rgba(201,169,110,.3)';e.currentTarget.style.transform=''}}>
          {t.book}
        </button>
        {/* Hamburger */}
        <button className="ham" onClick={()=>setMenu(!menu)} style={{display:'none',background:'rgba(201,169,110,.08)',border:'1px solid rgba(201,169,110,.2)',borderRadius:8,color:'#C9A96E',cursor:'pointer',fontSize:18,padding:'5px 8px',lineHeight:1}}>☰</button>
      </div>

      {/* Mobile menu */}
      {menu && (
        <div style={{position:'absolute',top:'100%',left:0,right:0,background:'rgba(11,11,18,.98)',backdropFilter:'blur(20px)',borderBottom:'1px solid rgba(201,169,110,.12)',padding:'16px 24px 20px',display:'flex',flexDirection:'column',gap:0,animation:'slideDown .3s ease'}} dir={isRTL?'rtl':'ltr'}>
          {['home','services','gallery','contact'].map(k=>(
            <a key={k} href={`#${k}`} onClick={()=>setMenu(false)} style={{color:'#A09880',textDecoration:'none',fontSize:15,fontFamily:ff,padding:'12px 0',borderBottom:'1px solid rgba(255,255,255,.04)',display:'block'}}>{t[k]}</a>
          ))}
          <button onClick={()=>{onBook();setMenu(false)}} style={{marginTop:14,padding:'13px',borderRadius:12,background:'linear-gradient(135deg,#C9A96E,#E8C98A)',border:'none',color:'#0A0A0F',fontWeight:700,cursor:'pointer',fontFamily:ff,fontSize:14,width:'100%'}}>{t.book}</button>
        </div>
      )}
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────
function Hero({lang,config,onBook}) {
  const t=T[lang], isRTL=lang==='ar'
  const name=config.name.split('/')[0].split('|')[0].trim()
  return (
    <section id="home" style={{minHeight:'100vh',position:'relative',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}} dir={isRTL?'rtl':'ltr'}>
      <HeroSlideshow images={config.images} />
      {[...Array(5)].map((_,i)=><div key={i} style={{position:'absolute',bottom:0,left:`${18+i*15}%`,width:1.5,height:45,background:'linear-gradient(to top,rgba(201,169,110,.45),transparent)',animation:`steam ${1.8+i*.3}s ease-in-out ${i*.22}s infinite`,zIndex:1}} />)}
      <div style={{position:'relative',zIndex:2,textAlign:'center',maxWidth:800,padding:'80px 20px 0'}}>
        <div style={{animation:'fadeInUp .7s ease .1s both'}}><Lbl>{isRTL?'مرحباً بك':'WELCOME TO'}</Lbl></div>
        <h1 style={{fontFamily:isRTL?'Tajawal':'Playfair Display',fontSize:'clamp(32px,7vw,78px)',fontWeight:700,lineHeight:1.1,margin:'12px 0 8px',background:'linear-gradient(135deg,#F5F0E8 20%,#C9A96E 60%,#E8C98A 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',animation:'fadeInUp .7s ease .2s both, glow 4s ease 2s infinite'}}>{name}</h1>
        <p style={{fontSize:'clamp(14px,2vw,19px)',color:'#A09880',marginBottom:8,fontStyle:isRTL?'normal':'italic',animation:'fadeInUp .7s ease .3s both',fontFamily:isRTL?'Tajawal':'Playfair Display,serif'}}>{t.hero.tagline}</p>
        <p style={{fontSize:12,color:'#5a5a6a',marginBottom:34,animation:'fadeInUp .7s ease .38s both',padding:'0 10px'}}>{config.address.replace('Adresse:','').replace('Arabie saoudite','').trim().slice(0,75)}</p>
        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap',animation:'fadeInUp .7s ease .46s both'}}>
          <button onClick={onBook} style={{padding:'14px 34px',borderRadius:50,background:'linear-gradient(135deg,#C9A96E,#E8C98A)',border:'none',color:'#0A0A0F',fontWeight:700,fontSize:14,cursor:'pointer',fontFamily:isRTL?'Tajawal':'Inter',boxShadow:'0 8px 28px rgba(201,169,110,.4)',transition:'all .3s'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 14px 40px rgba(201,169,110,.6)'}} onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 28px rgba(201,169,110,.4)'}}>
            {t.hero.cta}
          </button>
          <a href="#services" style={{padding:'14px 34px',borderRadius:50,background:'rgba(201,169,110,.07)',border:'1.5px solid rgba(201,169,110,.35)',color:'#C9A96E',fontWeight:600,fontSize:13,textDecoration:'none',fontFamily:isRTL?'Tajawal':'Inter',transition:'all .3s',display:'inline-block'}} onMouseEnter={e=>{e.currentTarget.style.background='rgba(201,169,110,.15)'}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(201,169,110,.07)'}}>
            {t.hero.scroll} ↓
          </a>
        </div>
        <div style={{display:'flex',gap:28,justifyContent:'center',marginTop:46,animation:'fadeInUp .7s ease .6s both',flexWrap:'wrap'}}>
          {[['+٥٠٠',isRTL?'عميلة سعيدة':'Happy Clients'],['٦',isRTL?'خدمات مميزة':'Services'],['⭐ ٤.٩',isRTL?'تقييم':'Rating']].map(([n,l],i)=>(
            <div key={i} style={{textAlign:'center'}}><div style={{fontSize:24,fontWeight:800,color:'#C9A96E',fontFamily:'Playfair Display,serif'}}>{n}</div><div style={{fontSize:10,color:'#5a5a6a',marginTop:3,letterSpacing:1}}>{l}</div></div>
          ))}
        </div>
      </div>
      <div style={{position:'absolute',bottom:26,left:'50%',transform:'translateX(-50%)',animation:'float 2.2s ease-in-out infinite',zIndex:2}}>
        <div style={{width:20,height:34,borderRadius:10,border:'2px solid rgba(201,169,110,.35)',display:'flex',justifyContent:'center',paddingTop:4}}>
          <div style={{width:3,height:6,borderRadius:2,background:'#C9A96E',animation:'steam 1.5s ease-in-out infinite'}} />
        </div>
      </div>
    </section>
  )
}

// ─── MARQUEE ──────────────────────────────────────────────────────────────
function Marquee({lang}) {
  const items=[...T[lang].marquee,...T[lang].marquee]
  return (
    <div style={{background:'linear-gradient(90deg,rgba(201,169,110,.08),rgba(201,169,110,.04),rgba(201,169,110,.08))',borderTop:'1px solid rgba(201,169,110,.15)',borderBottom:'1px solid rgba(201,169,110,.15)',overflow:'hidden',padding:'12px 0'}}>
      <div style={{display:'flex',gap:52,animation:'marquee 24s linear infinite',whiteSpace:'nowrap',width:'max-content'}}>
        {items.map((x,i)=><span key={i} style={{color:'#C9A96E',fontSize:12.5,letterSpacing:2,fontFamily:lang==='ar'?'Tajawal':'Inter',fontWeight:500}}>{x}</span>)}
      </div>
    </div>
  )
}

// ─── SERVICES ─────────────────────────────────────────────────────────────
function Services({lang,onBook}) {
  const t=T[lang].services, isRTL=lang==='ar'
  return (
    <section id="services" style={{padding:'88px 20px',background:'#0D0D14'}} dir={isRTL?'rtl':'ltr'}>
      <div style={{maxWidth:1060,margin:'0 auto'}}>
        <Reveal style={{textAlign:'center',marginBottom:8}}><Lbl>{isRTL?'خدماتنا':'SERVICES'}</Lbl></Reveal>
        <Reveal delay={.1} style={{textAlign:'center'}}><h2 style={{fontFamily:isRTL?'Tajawal':'Playfair Display',fontSize:'clamp(24px,4.5vw,46px)',fontWeight:700,color:'#F5F0E8'}}>{t.title}</h2></Reveal>
        <Reveal delay={.18} style={{textAlign:'center',marginBottom:44}}><p style={{color:'#A09880',fontSize:14,marginTop:8}}>{t.sub}</p></Reveal>
        <GoldDiv />
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))',gap:18,marginTop:32}}>
          {SERVICES.map((s,i)=>(
            <Reveal key={s.id} delay={i*.07}>
              <div style={{background:'linear-gradient(145deg,#111118,#181824)',border:'1px solid rgba(201,169,110,.09)',borderRadius:16,padding:24,position:'relative',overflow:'hidden',transition:'all .32s',height:'100%'}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,169,110,.38)';e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.boxShadow='0 18px 44px rgba(0,0,0,.5)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,169,110,.09)';e.currentTarget.style.transform='';e.currentTarget.style.boxShadow=''}}>
                <div style={{position:'absolute',top:0,right:0,width:64,height:64,background:'radial-gradient(circle,rgba(201,169,110,.06) 0%,transparent 70%)',borderRadius:'0 16px 0 100%'}} />
                <span style={{fontSize:32}}>{s.icon}</span>
                <h3 style={{fontFamily:isRTL?'Tajawal':'Playfair Display',fontSize:17,fontWeight:600,color:'#F5F0E8',margin:'10px 0 7px'}}>{isRTL?s.nameAr:s.nameEn}</h3>
                <p style={{color:'#888',fontSize:12.5,lineHeight:1.6,marginBottom:14}}>{isRTL?s.descAr:s.descEn}</p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderTop:'1px solid rgba(255,255,255,.05)',paddingTop:12}}>
                  <div><span style={{fontSize:19,fontWeight:700,color:'#C9A96E'}}>{s.price}</span> <span style={{fontSize:11,color:'#888'}}>{isRTL?'ر.س':'SAR'}</span></div>
                  <button onClick={onBook} style={{padding:'7px 16px',borderRadius:22,background:'rgba(201,169,110,.09)',border:'1px solid rgba(201,169,110,.25)',color:'#C9A96E',cursor:'pointer',fontSize:11,fontWeight:600,fontFamily:isRTL?'Tajawal':'Inter',transition:'all .2s'}} onMouseEnter={e=>{e.currentTarget.style.background='#C9A96E';e.currentTarget.style.color='#0A0A0F'}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(201,169,110,.09)';e.currentTarget.style.color='#C9A96E'}}>
                    {T[lang].nav.book}
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── GALLERY ──────────────────────────────────────────────────────────────
function Gallery({lang,config}) {
  const t=T[lang].gallery, isRTL=lang==='ar'
  const imgs=config.images
  return (
    <section id="gallery" style={{padding:'88px 20px',background:'#0A0A0F'}} dir={isRTL?'rtl':'ltr'}>
      <div style={{maxWidth:1060,margin:'0 auto'}}>
        <Reveal style={{textAlign:'center',marginBottom:8}}><Lbl>{isRTL?'المعرض':'GALLERY'}</Lbl></Reveal>
        <Reveal delay={.1} style={{textAlign:'center',marginBottom:44}}>
          <h2 style={{fontFamily:isRTL?'Tajawal':'Playfair Display',fontSize:'clamp(24px,4.5vw,46px)',fontWeight:700,color:'#F5F0E8'}}>{t.title}</h2>
          <p style={{color:'#888',marginTop:8,fontSize:13}}>{t.sub}</p>
        </Reveal>
        {imgs.length>0 ? (
          <div style={{columns:'3 160px',gap:10}}>
            {imgs.map((src,i)=>(
              <Reveal key={i} delay={i*.06}>
                <div style={{marginBottom:10,borderRadius:12,overflow:'hidden',border:'1px solid rgba(201,169,110,.08)',cursor:'pointer',transition:'all .3s',breakInside:'avoid',display:'block'}} onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.02)';e.currentTarget.style.borderColor='rgba(201,169,110,.38)'}} onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.borderColor='rgba(201,169,110,.08)'}}>
                  <img src={src} alt="" style={{width:'100%',display:'block'}} loading="lazy" onError={e=>{e.target.parentNode.style.display='none'}} />
                </div>
              </Reveal>
            ))}
          </div>
        ):(
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12}}>
            {['💇','🌸','✨','💅','💆','🌿'].map((emoji,i)=>(
              <Reveal key={i} delay={i*.06}>
                <div style={{aspectRatio:'1',background:`linear-gradient(${130+i*22}deg,#1A1A26,#111118)`,borderRadius:14,border:'1px solid rgba(201,169,110,.09)',display:'flex',alignItems:'center',justifyContent:'center',transition:'all .3s',fontSize:36}} onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,169,110,.38)';e.currentTarget.style.transform='scale(1.03)'}} onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,169,110,.09)';e.currentTarget.style.transform=''}}>
                  {emoji}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ─── CONTACT + SOCIAL ─────────────────────────────────────────────────────
function Contact({lang,config,onBook}) {
  const t=T[lang].contact, isRTL=lang==='ar'
  const addr=config.address.replace('Adresse:','').replace('Arabie saoudite','').trim()
  const waPhone=config.waNumber
  const phone=config.phone
  // Extract handle from whatsapp URL for TikTok/Instagram placeholder
  const socialLinks=[
    {icon:'💬',label:'WhatsApp',color:'#25D366',href:`https://wa.me/${waPhone}`,username:`+${waPhone}`},
    {icon:'📸',label:'Instagram',color:'#E1306C',href:`https://instagram.com`,username:'@'+config.name.split(' ')[0].toLowerCase().replace(/[^a-z]/g,'')+'_sa'},
    {icon:'🎵',label:'TikTok',color:'#FF0050',href:`https://tiktok.com`,username:'@'+config.name.split(' ')[0].toLowerCase().replace(/[^a-z]/g,'')},
    {icon:'📱',label:'Snapchat',color:'#FFFC00',href:`https://snapchat.com`,username:config.name.split(' ')[0].toLowerCase().replace(/[^a-z]/g,'')},
  ]
  return (
    <section id="contact" style={{padding:'88px 20px',background:'#0D0D14'}} dir={isRTL?'rtl':'ltr'}>
      <div style={{maxWidth:920,margin:'0 auto'}}>
        <Reveal style={{textAlign:'center',marginBottom:8}}><Lbl>{isRTL?'تواصل':'CONTACT'}</Lbl></Reveal>
        <Reveal delay={.1} style={{textAlign:'center',marginBottom:44}}><h2 style={{fontFamily:isRTL?'Tajawal':'Playfair Display',fontSize:'clamp(24px,4.5vw,46px)',fontWeight:700,color:'#F5F0E8'}}>{t.title}</h2></Reveal>
        <GoldDiv />
        {/* Info cards */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:14,marginTop:30}}>
          {[
            {icon:'📞',label:t.call,val:`+${phone}`,href:`tel:+${phone}`},
            {icon:'📍',label:t.address,val:addr.slice(0,55),href:null},
            {icon:'🕐',label:t.hours,val:t.hoursVal,href:null},
          ].map((c,i)=>(
            <Reveal key={i} delay={i*.07}>
              <div style={{background:'#111118',border:'1px solid rgba(201,169,110,.09)',borderRadius:14,padding:20,textAlign:'center',height:'100%',boxSizing:'border-box',transition:'all .28s'}} onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(201,169,110,.32)';e.currentTarget.style.transform='translateY(-3px)'}} onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(201,169,110,.09)';e.currentTarget.style.transform=''}}>
                <div style={{fontSize:26,marginBottom:9}}>{c.icon}</div>
                <div style={{fontSize:9,color:'#555',letterSpacing:2,marginBottom:7,textTransform:'uppercase',fontFamily:'Inter,sans-serif'}}>{c.label}</div>
                {c.href?<a href={c.href} style={{color:'#C9A96E',fontSize:13,textDecoration:'none',fontWeight:600}}>{c.val}</a>:<div style={{color:'#888',fontSize:12,lineHeight:1.5}}>{c.val}</div>}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Social Media */}
        <Reveal delay={.25} style={{marginTop:44}}>
          <div style={{textAlign:'center',marginBottom:18}}>
            <Lbl>{t.social}</Lbl>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(130px,1fr))',gap:12}}>
            {socialLinks.map((s,i)=>(
              <a key={i} href={s.href} target="_blank" rel="noreferrer" style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8,padding:'18px 12px',borderRadius:14,background:'rgba(255,255,255,.03)',border:`1px solid ${s.color}22`,textDecoration:'none',transition:'all .28s'}} onMouseEnter={e=>{e.currentTarget.style.background=s.color+'14';e.currentTarget.style.borderColor=s.color+'55';e.currentTarget.style.transform='translateY(-3px)'}} onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.03)';e.currentTarget.style.borderColor=s.color+'22';e.currentTarget.style.transform=''}}>
                <span style={{fontSize:28}}>{s.icon}</span>
                <span style={{fontSize:12,fontWeight:700,color:s.color}}>{s.label}</span>
                <span style={{fontSize:10,color:'#666'}}>{s.username}</span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={.38} style={{display:'flex',justifyContent:'center',marginTop:40}}>
          <button onClick={onBook} style={{padding:'15px 42px',borderRadius:50,background:'linear-gradient(135deg,#C9A96E,#E8C98A)',border:'none',color:'#0A0A0F',fontWeight:700,fontSize:14,cursor:'pointer',fontFamily:isRTL?'Tajawal':'Inter',boxShadow:'0 8px 26px rgba(201,169,110,.32)',transition:'all .28s'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-3px)';e.currentTarget.style.boxShadow='0 14px 38px rgba(201,169,110,.52)'}} onMouseLeave={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 8px 26px rgba(201,169,110,.32)'}}>
            {T[lang].nav.book} ✨
          </button>
        </Reveal>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────
function Footer({lang,config}) {
  const t=T[lang].footer, isRTL=lang==='ar'
  const name=config.name.split('/')[0].split('|')[0].trim().slice(0,32)
  return (
    <footer style={{background:'#070710',borderTop:'1px solid rgba(201,169,110,.08)',padding:'28px 20px',textAlign:'center'}} dir={isRTL?'rtl':'ltr'}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,marginBottom:10}}>
        <span style={{fontSize:16}}>🌸</span>
        <span style={{fontFamily:isRTL?'Tajawal':'Playfair Display',color:'#C9A96E',fontSize:14,fontWeight:600}}>{name}</span>
      </div>
      <p style={{fontSize:11,color:'#333'}}>© 2025 {name} • {t.rights}</p>
    </footer>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [lang,setLang]=useState('ar')
  const [booking,setBooking]=useState(false)
  const [scrolled,setScrolled]=useState(false)
  const config=getSpaConfig()

  useEffect(()=>{ document.documentElement.dir=lang==='ar'?'rtl':'ltr'; document.documentElement.lang=lang },[lang])
  useEffect(()=>{ const f=()=>setScrolled(window.scrollY>50); window.addEventListener('scroll',f); return()=>window.removeEventListener('scroll',f) },[])

  const openBook=useCallback(()=>setBooking(true),[])

  return (
    <>
      <style>{`
        @keyframes fadeInUp{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeInLeft{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeInRight{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:translateX(0)}}
        @keyframes shimmer{0%,100%{opacity:.6}50%{opacity:1}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes rotateGold{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pulse-gold{0%,100%{box-shadow:0 0 0 0 rgba(201,169,110,.45)}60%{box-shadow:0 0 0 14px rgba(201,169,110,0)}}
        @keyframes steam{0%{transform:translateY(0);opacity:.7}100%{transform:translateY(-65px);opacity:0}}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes scaleIn{from{transform:scale(.88);opacity:0}to{transform:scale(1);opacity:1}}
        @keyframes slideDown{from{transform:translateY(-100%);opacity:0}to{transform:translateY(0);opacity:1}}
        @keyframes glow{0%,100%{text-shadow:0 0 18px rgba(201,169,110,.28)}50%{text-shadow:0 0 52px rgba(201,169,110,.65),0 0 90px rgba(201,169,110,.3)}}
        @keyframes fadeInOverlay{from{opacity:0}to{opacity:1}}
        @keyframes shakeWarn{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{background:#0A0A0F;color:#F5F0E8;overflow-x:hidden;font-family:'Tajawal',sans-serif}
        ::selection{background:#C9A96E;color:#0A0A0F}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:#0A0A0F}
        ::-webkit-scrollbar-thumb{background:#C9A96E;border-radius:2px}
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator{filter:invert(.4) brightness(1.5)}
        input:focus,textarea:focus{border-color:rgba(201,169,110,.5)!important;box-shadow:0 0 0 3px rgba(201,169,110,.08)}
        @media(max-width:768px){
          .desk-nav{display:none!important}
          .ham{display:flex!important}
          .book-btn{padding:8px 15px!important;font-size:12px!important}
        }
        @media(max-width:480px){
          .book-btn span{display:none}
        }
        @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>
      <CursorGlow />
      <ParticleCanvas />
      <Navbar lang={lang} setLang={setLang} config={config} onBook={openBook} scrolled={scrolled} />
      <main>
        <Hero lang={lang} config={config} onBook={openBook} />
        <Marquee lang={lang} />
        <Services lang={lang} onBook={openBook} />
        <Gallery lang={lang} config={config} />
        <Contact lang={lang} config={config} onBook={openBook} />
      </main>
      <Footer lang={lang} config={config} />
      <Chat lang={lang} config={config} onBook={openBook} />
      {booking && <BookingModal lang={lang} config={config} onClose={()=>setBooking(false)} />}
    </>
  )
}