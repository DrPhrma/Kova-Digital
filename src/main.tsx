import React from 'react';
import { createRoot } from 'react-dom/client';
import TealTreasuryLanding from './components/teal-treasury-landing';
import './site.css';

function CursorFX(){React.useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;const ring=document.createElement('div');ring.className='kova-cursor-ring';const core=document.createElement('div');core.className='kova-cursor-core';const trail=Array.from({length:7},()=>{const el=document.createElement('i');el.className='kova-cursor-trail';document.body.appendChild(el);return el});document.body.append(ring,core);let x=-100,y=-100,rx=x,ry=y,raf=0;const points=trail.map(()=>({x,y}));const move=(e)=>{x=e.clientX;y=e.clientY;points.unshift({x,y});points.length=trail.length;trail.forEach((el,i)=>{const p=points[Math.min(i,points.length-1)];el.style.transform='translate3d('+p.x+'px,'+p.y+'px,0) scale('+(1-i*.105)+')';el.style.opacity=String(.48-i*.055)});if(!raf)raf=requestAnimationFrame(function follow(){rx+=(x-rx)*.22;ry+=(y-ry)*.22;ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';core.style.transform='translate3d('+x+'px,'+y+'px,0)';raf=requestAnimationFrame(follow)})};const over=(e)=>{if(e.target.closest('a,button,input,textarea,select,[role="button"]'))ring.classList.add('is-hovering');else ring.classList.remove('is-hovering')};const hide=()=>{ring.style.opacity='0';core.style.opacity='0';trail.forEach(el=>el.style.opacity='0')};const show=()=>{ring.style.opacity='1';core.style.opacity='1'};window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerover',over);document.addEventListener('pointerout',()=>ring.classList.remove('is-hovering'));document.addEventListener('pointerleave',hide);document.addEventListener('pointerenter',show);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerover',over);document.removeEventListener('pointerleave',hide);document.removeEventListener('pointerenter',show);if(raf)cancelAnimationFrame(raf);ring.remove();core.remove();trail.forEach(el=>el.remove())}},[]);return null}

const copy={
 en:{
  servicesLabel:'What we do',servicesTitle:'Digital solutions, made useful.',servicesIntro:'From a first online presence to a tailored web application, every project starts with what you actually need.',
  services:[
   ['01','Business websites','A polished online home that explains what you do, builds trust and helps the right people take the next step.','Single-page and multi-page websites · Responsive layouts · Contact pathways'],
   ['02','Landing pages','Focused pages for launches, campaigns and individual services, designed around one clear goal.','Clear messaging · Conversion-focused structure · Thoughtful motion'],
   ['03','Custom dashboards','Useful interfaces for viewing information, managing workflows and bringing everyday tasks into one place.','Custom views · Data presentation · Workflow-focused UI'],
   ['04','Web applications','Purpose-built browser experiences with functionality shaped around your requirements.','Interactive features · Custom logic · Scalable foundations'],
   ['05','UI / UX design','A visual and interaction system that feels considered, consistent and intuitive to use.','Page structure · Visual direction · Interaction design'],
   ['06','Maintenance & improvements','Practical updates and refinements to keep an existing website useful and working smoothly.','Content updates · Bug fixes · Agreed support']
  ],
  whyLabel:'Why Kova',whyTitle:'Good work is in the details.',whyIntro:'A focused, independent approach—without unnecessary complexity.',
  why:[
   ['Built around your brief','No one-size-fits-all themes presented as custom work. The structure and functionality are planned around your actual goals.'],
   ['Designed for every screen','Responsive layouts and clear interactions, with mobile use considered from the beginning.'],
   ['Design with a purpose','Visual polish supports readability, navigation and the job the website needs to do.'],
   ['Straightforward collaboration','Scope, milestones, revisions and timelines are discussed before development begins.']
  ],
  pricingLabel:'Packages & pricing',pricingTitle:'A clear starting point. Room to grow.',pricingIntro:'Choose a starting package. The final scope is agreed with you before work begins.',
  packages:[
   {name:'Starter',price:'₹6,000–₹12,000',desc:'A professional starting point for an individual, local business or small brand.',features:['Single-page website','Responsive design','Contact section','Custom branding','Basic animations'],support:'7 days after launch',featured:false},
   {name:'Professional',price:'₹15,000–₹30,000',desc:'A more complete website for a business that needs room to explain, showcase and grow.',features:['Multi-page website','Custom UI / UX design','Responsive design','Basic SEO setup','Animations and interactions','Custom functionality','Post-launch support'],support:'14 days after launch',featured:true},
   {name:'Custom',price:'Project-specific quote',desc:'A tailored build for advanced requirements, custom workflows or a complete web application.',features:['Advanced functionality','Custom dashboards and integrations','Tailored design','Web application development','Complex interactions','Project-specific features','Post-launch support'],support:'30 days after launch',featured:false}
  ],
  processLabel:'How we work',processTitle:'From first idea to launch day.',processIntro:'A clear process keeps the project focused and makes expectations easier to manage.',
  process:[
   ['01','Discovery','We discuss your business, audience, goals, requirements and what success should look like.'],
   ['02','Planning','We agree on the scope, pages, features, milestones, timeline and project estimate.'],
   ['03','Design','We shape the visual direction, layout and user experience before the full build.'],
   ['04','Development','The approved design becomes a responsive, functional website or application.'],
   ['05','Testing','We review the experience across screen sizes, check links and test the agreed functionality.'],
   ['06','Delivery & support','The project is handed over with the agreed post-launch support period.']
  ],
  projectsLabel:'Independent / personal projects',projectsTitle:'Selected work from the workbench.',projectsIntro:'These are personal projects and experiments—not client commissions.',
  projects:[
   ['Anvil','Browser productivity toolkit','A collection of practical browser-based utilities built with a lightweight, dependency-free approach.','https://drphrma.github.io/Anvil/','https://github.com/DrPhrma/Anvil'],
   ['AadiOS','Web project','A web-based project exploring a unified digital interface and experience.','https://drphrma.github.io/AadiOS/','https://github.com/DrPhrma/AadiOS'],
   ['Project PepperVA','Local AI assistant','A Windows-based assistant project focused on local interaction, memory and productivity support.','https://pepperva.runs-on.dev/','https://github.com/DrPhrma/Project-PepperVA']
  ],
  aboutLabel:'The person behind Kova',aboutTitle:'Meet Aadi — Founder of Kova Digital',
  about:[
   "I'm Aadi, an independent developer and the founder of Kova Digital. I enjoy building digital experiences that combine thoughtful design with practical functionality.",
   'From websites and interactive tools to custom web applications, my focus is on creating solutions that look polished, work smoothly and serve a real purpose.',
   'Kova Digital is where I bring that approach to client projects.'
  ],
  faqLabel:'A few useful details',faqTitle:'Questions, answered.',
  faqs:[
   ['What services do you offer?','Kova Digital works on business websites, landing pages, custom dashboards, web applications, UI / UX design and selected maintenance work.'],
   ['How does the process work?','We begin with discovery and planning, agree on the scope and milestones, then move through design, development, testing and delivery.'],
   ['How much does a project cost?','Starter projects are estimated at ₹6,000–₹12,000 and Professional projects at ₹15,000–₹30,000. Custom projects receive a project-specific quote after requirements are understood.'],
   ['Do you provide maintenance?','Post-launch support is included for a defined period in each package: 7 days for Starter, 14 days for Professional and 30 days for Custom. Ongoing maintenance can be discussed separately.'],
   ['How can I start a project?','Send an email or Instagram message with a short description of your idea, business and what you need. We can then discuss scope and next steps.'],
   ['How long does development take?','Timelines depend on the number of pages, content readiness and functionality. A realistic timeline is agreed before work begins.'],
   ['Can I request custom functionality?','Yes. Share what you need the website or application to do. Feasibility, scope and pricing will be discussed before it is added to the project.']
  ],
  contactTitle:'Have an idea? Let’s build it with purpose.',contactText:'Tell Kova Digital a little about your business and what you would like to create. We’ll discuss the requirements, scope and a sensible way forward.',
  contactLabel:'Start a project',footer:'Independent digital studio · India · All projects shown are personal work unless clearly stated otherwise.'
 },
 hi:{
  servicesLabel:'हम क्या बनाते हैं',servicesTitle:'काम के डिजिटल समाधान।',servicesIntro:'एक नई ऑनलाइन पहचान से लेकर कस्टम वेब एप्लिकेशन तक—हर प्रोजेक्ट आपकी वास्तविक ज़रूरत से शुरू होता है।',
  services:[
   ['01','बिज़नेस वेबसाइट','एक साफ़ और पेशेवर वेबसाइट जो आपके काम को समझाए, भरोसा बनाए और लोगों को अगला कदम लेने में मदद करे।','सिंगल और मल्टी-पेज वेबसाइट · रिस्पॉन्सिव लेआउट · संपर्क विकल्प'],
   ['02','लैंडिंग पेज','लॉन्च, कैंपेन और खास सेवाओं के लिए उद्देश्य-केंद्रित पेज।','स्पष्ट संदेश · केंद्रित संरचना · सहज एनिमेशन'],
   ['03','कस्टम डैशबोर्ड','जानकारी देखने, वर्कफ़्लो संभालने और रोज़मर्रा के काम आसान बनाने वाले इंटरफ़ेस।','कस्टम व्यू · डेटा प्रेज़ेंटेशन · उपयोगी UI'],
   ['04','वेब एप्लिकेशन','आपकी ज़रूरतों के अनुसार तैयार किए गए इंटरैक्टिव ब्राउज़र अनुभव।','इंटरैक्टिव फीचर्स · कस्टम लॉजिक · मजबूत आधार'],
   ['05','UI / UX डिज़ाइन','ऐसा डिज़ाइन और इंटरैक्शन सिस्टम जो सहज, सुसंगत और समझने में आसान हो।','पेज संरचना · विज़ुअल दिशा · इंटरैक्शन डिज़ाइन'],
   ['06','मेंटेनेंस और सुधार','मौजूदा वेबसाइट को बेहतर और सुचारु बनाए रखने के लिए व्यावहारिक अपडेट।','कंटेंट अपडेट · बग फिक्स · तय सपोर्ट']
  ],
  whyLabel:'Kova क्यों',whyTitle:'अच्छा काम छोटी बातों में दिखता है।',whyIntro:'एक केंद्रित और स्वतंत्र तरीका—बिना अनावश्यक जटिलता के।',
  why:[
   ['आपकी ज़रूरत के अनुसार','रेडीमेड थीम को कस्टम काम बताकर पेश नहीं किया जाता। संरचना और फीचर्स आपके लक्ष्य के अनुसार तय होते हैं।'],
   ['हर स्क्रीन के लिए','मोबाइल से शुरुआत करते हुए रिस्पॉन्सिव लेआउट और स्पष्ट इंटरैक्शन।'],
   ['उद्देश्यपूर्ण डिज़ाइन','विज़ुअल क्वालिटी पढ़ने, नेविगेशन और वेबसाइट के उद्देश्य को बेहतर बनाती है।'],
   ['स्पष्ट सहयोग','डेवलपमेंट से पहले स्कोप, माइलस्टोन, बदलाव और समयसीमा तय की जाती है।']
  ],
  pricingLabel:'पैकेज और कीमत',pricingTitle:'एक स्पष्ट शुरुआत। आगे बढ़ने की जगह।',pricingIntro:'किसी पैकेज से शुरुआत करें। काम शुरू होने से पहले अंतिम स्कोप तय किया जाएगा।',
  packages:[
   {name:'Starter',price:'₹6,000–₹12,000',desc:'व्यक्तिगत ब्रांड, स्थानीय व्यवसाय या छोटे बिज़नेस के लिए पेशेवर शुरुआत।',features:['सिंगल-पेज वेबसाइट','रिस्पॉन्सिव डिज़ाइन','कॉन्टैक्ट सेक्शन','कस्टम ब्रांडिंग','बेसिक एनिमेशन'],support:'लॉन्च के बाद 7 दिन',featured:false},
   {name:'Professional',price:'₹15,000–₹30,000',desc:'ऐसे व्यवसाय के लिए पूरी वेबसाइट जिसे विस्तार से जानकारी और सेवाएँ दिखानी हों।',features:['मल्टी-पेज वेबसाइट','कस्टम UI / UX डिज़ाइन','रिस्पॉन्सिव डिज़ाइन','बेसिक SEO सेटअप','एनिमेशन और इंटरैक्शन','कस्टम फीचर्स','लॉन्च के बाद सपोर्ट'],support:'लॉन्च के बाद 14 दिन',featured:true},
   {name:'Custom',price:'प्रोजेक्ट के अनुसार कोट',desc:'एडवांस फीचर्स, कस्टम वर्कफ़्लो या वेब एप्लिकेशन के लिए विशेष निर्माण।',features:['एडवांस फीचर्स','कस्टम डैशबोर्ड और इंटीग्रेशन','ज़रूरत के अनुसार डिज़ाइन','वेब एप्लिकेशन डेवलपमेंट','कॉम्प्लेक्स इंटरैक्शन','प्रोजेक्ट-विशिष्ट फीचर्स','लॉन्च के बाद सपोर्ट'],support:'लॉन्च के बाद 30 दिन',featured:false}
  ],
  processLabel:'हम कैसे काम करते हैं',processTitle:'पहले विचार से लॉन्च तक।',processIntro:'एक स्पष्ट प्रक्रिया प्रोजेक्ट को केंद्रित रखती है और अपेक्षाएँ तय करती है।',
  process:[
   ['01','ज़रूरत समझना','हम आपके व्यवसाय, ऑडियंस, लक्ष्य और आवश्यकताओं पर चर्चा करते हैं।'],
   ['02','प्लानिंग','स्कोप, पेज, फीचर्स, माइलस्टोन, समय और अनुमान तय किए जाते हैं।'],
   ['03','डिज़ाइन','पूरा निर्माण शुरू करने से पहले विज़ुअल दिशा, लेआउट और अनुभव तैयार होता है।'],
   ['04','डेवलपमेंट','स्वीकृत डिज़ाइन को रिस्पॉन्सिव और काम करने वाली वेबसाइट या ऐप में बदला जाता है।'],
   ['05','टेस्टिंग','अलग-अलग स्क्रीन, लिंक और तय किए गए फीचर्स की जाँच होती है।'],
   ['06','डिलीवरी और सपोर्ट','प्रोजेक्ट सौंपा जाता है और तय पोस्ट-लॉन्च सपोर्ट दिया जाता है।']
  ],
  projectsLabel:'स्वतंत्र / व्यक्तिगत प्रोजेक्ट',projectsTitle:'हमारे वर्कबेंच से चुने हुए काम।',projectsIntro:'ये व्यक्तिगत प्रोजेक्ट और प्रयोग हैं—क्लाइंट के लिए किए गए काम नहीं।',
  projects:[
   ['Anvil','ब्राउज़र प्रोडक्टिविटी टूलकिट','हल्के और बिना अतिरिक्त डिपेंडेंसी वाले तरीके से बनाए गए उपयोगी ब्राउज़र टूल।','https://drphrma.github.io/Anvil/','https://github.com/DrPhrma/Anvil'],
   ['AadiOS','वेब प्रोजेक्ट','एक एकीकृत डिजिटल इंटरफ़ेस और अनुभव को एक्सप्लोर करने वाला वेब प्रोजेक्ट।','https://drphrma.github.io/AadiOS/','https://github.com/DrPhrma/AadiOS'],
   ['Project PepperVA','लोकल AI असिस्टेंट','लोकल इंटरैक्शन, मेमोरी और प्रोडक्टिविटी पर केंद्रित Windows असिस्टेंट प्रोजेक्ट।','https://pepperva.runs-on.dev/','https://github.com/DrPhrma/Project-PepperVA']
  ],
  aboutLabel:'Kova के पीछे का व्यक्ति',aboutTitle:'मिलिए Aadi से — Kova Digital के संस्थापक',
  about:[
   'मैं Aadi हूँ, एक स्वतंत्र डेवलपर और Kova Digital का संस्थापक। मुझे ऐसे डिजिटल अनुभव बनाना पसंद है जिनमें अच्छा डिज़ाइन और उपयोगी फीचर्स साथ हों।',
   'वेबसाइट और इंटरैक्टिव टूल से लेकर कस्टम वेब एप्लिकेशन तक, मेरा ध्यान ऐसे समाधान बनाने पर है जो अच्छे दिखें, सुचारु चलें और वास्तविक काम आएँ।',
   'Kova Digital वह जगह है जहाँ मैं इसी सोच को क्लाइंट प्रोजेक्ट्स में लाता हूँ।'
  ],
  faqLabel:'कुछ ज़रूरी बातें',faqTitle:'आपके सवाल, हमारे जवाब।',
  faqs:[
   ['आप कौन-सी सेवाएँ देते हैं?','Kova Digital बिज़नेस वेबसाइट, लैंडिंग पेज, कस्टम डैशबोर्ड, वेब एप्लिकेशन, UI / UX डिज़ाइन और चुनिंदा मेंटेनेंस का काम करता है।'],
   ['काम की प्रक्रिया कैसी है?','शुरुआत ज़रूरत समझने और प्लानिंग से होती है। स्कोप और माइलस्टोन तय होने के बाद डिज़ाइन, डेवलपमेंट, टेस्टिंग और डिलीवरी होती है।'],
   ['प्रोजेक्ट की कीमत कितनी है?','Starter का अनुमान ₹6,000–₹12,000 और Professional का ₹15,000–₹30,000 है। Custom प्रोजेक्ट की कीमत आवश्यकताएँ समझने के बाद तय होती है।'],
   ['क्या मेंटेनेंस भी मिलता है?','हर पैकेज में तय पोस्ट-लॉन्च सपोर्ट शामिल है: Starter में 7 दिन, Professional में 14 दिन और Custom में 30 दिन। आगे का मेंटेनेंस अलग से तय किया जा सकता है।'],
   ['प्रोजेक्ट कैसे शुरू करें?','अपने बिज़नेस, आइडिया और ज़रूरत का छोटा विवरण ईमेल या Instagram पर भेजें। इसके बाद स्कोप और अगले कदमों पर चर्चा होगी।'],
   ['वेबसाइट बनने में कितना समय लगेगा?','समय पेज, कंटेंट और फीचर्स पर निर्भर करता है। काम शुरू होने से पहले वास्तविक समयसीमा तय की जाएगी।'],
   ['क्या कस्टम फीचर बनवा सकते हैं?','हाँ। बताइए कि वेबसाइट या ऐप से क्या करवाना है। फीचर की संभावना, स्कोप और कीमत पहले तय की जाएगी।']
  ],
  contactTitle:'कोई आइडिया है? उसे सही तरीके से बनाते हैं।',contactText:'अपने बिज़नेस और उस डिजिटल अनुभव के बारे में बताइए जिसे आप बनाना चाहते हैं। हम ज़रूरतों, स्कोप और आगे के तरीके पर चर्चा करेंगे।',
  contactLabel:'प्रोजेक्ट शुरू करें',footer:'स्वतंत्र डिजिटल स्टूडियो · भारत · यहाँ दिखाए गए सभी प्रोजेक्ट व्यक्तिगत कार्य हैं, जब तक अलग से न बताया जाए।'
 }
};

function KovaContent({hi}:{hi:boolean}){
 const c=hi?copy.hi:copy.en;
 return <main className="kova-content">
  <section className="kova-intro-strip"><div className="kova-content-wrap"><span>INDEPENDENT DIGITAL STUDIO · INDIA</span><p>{hi?'वेबसाइट, डिजिटल टूल और कस्टम वेब अनुभव।':'Websites, digital tools and custom web experiences.'}</p></div></section>
  <section className="kova-section" id="services"><div className="kova-content-wrap"><div className="kova-eyebrow">{c.servicesLabel}</div><div className="kova-heading-row"><h2>{c.servicesTitle}</h2><p>{c.servicesIntro}</p></div><div className="kova-services-grid">{c.services.map((x)=><article className="kova-card kova-service" key={x[0]}><span className="kova-index">{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p><small>{x[3]}</small><i>↗</i></article>)}</div></div></section>
  <section className="kova-section kova-difference" id="why"><div className="kova-content-wrap"><div className="kova-eyebrow">{c.whyLabel}</div><div className="kova-heading-row"><h2>{c.whyTitle}</h2><p>{c.whyIntro}</p></div><div className="kova-why-grid">{c.why.map((x,i)=><article className="kova-why-card" key={x[0]}><span>0{i+1}</span><h3>{x[0]}</h3><p>{x[1]}</p></article>)}</div></div></section>
  <section className="kova-section" id="pricing"><div className="kova-content-wrap"><div className="kova-eyebrow">{c.pricingLabel}</div><div className="kova-heading-row"><h2>{c.pricingTitle}</h2><p>{c.pricingIntro}</p></div><div className="kova-packages-grid">{c.packages.map((x)=><article className={'kova-package'+(x.featured?' featured':'')} key={x.name}><div className="kova-package-top"><span>{x.featured?(hi?'अनुशंसित पैकेज':'MOST COMPREHENSIVE'):(hi?'KOVA पैकेज':'KOVA PACKAGE')}</span><h3>{x.name}</h3><strong>{x.price}</strong><p>{x.desc}</p></div><ul>{x.features.map(f=><li key={f}><span>✓</span>{f}</li>)}</ul><div className="kova-support"><span>{hi?'लॉन्च के बाद सपोर्ट':'POST-LAUNCH SUPPORT'}</span><b>{x.support}</b></div><a className="kova-card-link" href="mailto:aadi.in@protonmail.com?subject=Kova%20Digital%20Project%20Enquiry">{hi?'इस पैकेज पर बात करें':'Discuss this package'} <span>↗</span></a></article>)}</div><p className="kova-pricing-foot">{hi?'कीमतें शुरुआती अनुमान हैं। अंतिम कोट स्कोप, कंटेंट, फीचर्स और इंटीग्रेशन पर निर्भर करेगा। डोमेन, होस्टिंग और पेड थर्ड-पार्टी सेवाएँ अलग होंगी, जब तक सहमति न हो। भुगतान माइलस्टोन के अनुसार होगा; बदलाव और समयसीमा पहले तय किए जाएँगे।':'Prices are indicative. Final quotes depend on scope, content, functionality and integrations. Domain, hosting and paid third-party services are separate unless agreed otherwise. Payments are milestone-based; revisions and delivery timelines are agreed before work begins.'}</p></div></section>
  <section className="kova-section kova-process" id="process"><div className="kova-content-wrap"><div className="kova-eyebrow">{c.processLabel}</div><div className="kova-heading-row"><h2>{c.processTitle}</h2><p>{c.processIntro}</p></div><div className="kova-process-grid">{c.process.map(x=><article className="kova-process-card" key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></div></section>
  <section className="kova-section" id="work"><div className="kova-content-wrap"><div className="kova-eyebrow">{c.projectsLabel}</div><div className="kova-heading-row"><h2>{c.projectsTitle}</h2><p>{c.projectsIntro}</p></div><div className="kova-projects-grid">{c.projects.map((x,i)=><article className="kova-project" key={x[0]}><div className={'kova-project-visual project-'+i}><span>{x[1]}</span><b>{x[0]}</b><i>↗</i><div className="project-orbit"></div></div><div className="kova-project-body"><h3>{x[0]}</h3><p>{x[2]}</p><div><a href={x[3]} target="_blank" rel="noreferrer">Live project ↗</a><a href={x[4]} target="_blank" rel="noreferrer">GitHub ↗</a></div></div></article>)}</div></div></section>
  <section className="kova-section kova-about" id="about"><div className="kova-content-wrap kova-about-layout"><div><div className="kova-eyebrow">{c.aboutLabel}</div><h2>{c.aboutTitle}</h2><span className="kova-about-mark">K.</span></div><div>{c.about.map((p,i)=><p key={i}>{p}</p>)}</div></div></section>
  <section className="kova-section kova-faq" id="faq"><div className="kova-content-wrap"><div className="kova-eyebrow">{c.faqLabel}</div><div className="kova-heading-row"><h2>{c.faqTitle}</h2><p>{hi?'प्रोजेक्ट शुरू करने से पहले जानने योग्य बातें।':'The practical details to know before starting a project.'}</p></div><div className="kova-faq-list">{c.faqs.map((x,i)=><details key={x[0]}><summary><span>{String(i+1).padStart(2,'0')}</span>{x[0]}<b>+</b></summary><p>{x[1]}</p></details>)}</div></div></section>
  <section className="kova-contact" id="contact"><div className="kova-content-wrap kova-contact-layout"><div><div className="kova-eyebrow">{c.contactLabel}</div><h2>{c.contactTitle}</h2><p>{c.contactText}</p></div><div className="kova-contact-links"><a href="mailto:aadi.in@protonmail.com"><span>EMAIL</span><b>aadi.in@protonmail.com</b><i>↗</i></a><a href="https://instagram.com/by.kovadigital" target="_blank" rel="noreferrer"><span>INSTAGRAM</span><b>@by.kovadigital</b><i>↗</i></a><a href="https://instagram.com/aadivanquish" target="_blank" rel="noreferrer"><span>FOUNDER</span><b>@aadivanquish</b><i>↗</i></a></div></div></section>
  <footer className="kova-footer"><div className="kova-content-wrap"><a href="#top" className="kova-footer-brand">KOVA<span>.</span></a><p>{c.footer}</p><span>© {new Date().getFullYear()} Kova Digital</span></div></footer>
 </main>
}

function App(){
 const [dark,setDark]=React.useState(true);
 const [hi,setHi]=React.useState(false);
 const c=hi?copy.hi:copy.en;
 return <div className={'kova-site '+(dark?'kova-dark':'kova-light')} id="top">
  <CursorFX/>
  <div className="kova-controls"><button className="kova-language-toggle" type="button" onClick={()=>setHi(v=>!v)}>{hi?'EN':'हिन्दी'}</button><button className="kova-theme-toggle" type="button" onClick={()=>setDark(v=>!v)}>{dark?'☼  Light mode':'☾  Dark mode'}</button></div>
  <TealTreasuryLanding brand="Kova Digital" palette={dark?{page:'#0b100e',paper:'#141b17',ink:'#edf3ed',muted:'#a0aea4',rule:'#29362e',deep:'#080d0b',deepInk:'#edf3ed',deepMuted:'#9aab9e',gold:'#c7a66a',lilac:'#26372d',lilacInk:'#e0eee2',accent:'#9ac5a4',accentInk:'#0b100e',good:'#8cc79c',chart:['#9ac5a4','#c7a66a','#7d9dca'],glow:['#1c3b2a','#493824','#263c49']}:{page:'#f4f3ed',paper:'#fffefa',ink:'#172a27',muted:'#68736d',rule:'#dfdfd5',deep:'#142c28',deepInk:'#f1f3ec',deepMuted:'#a6b5ac',gold:'#a17b45',lilac:'#dce6dc',lilacInk:'#203b31',accent:'#173b32',accentInk:'#ffffff',good:'#477b5c',chart:['#173b32','#a17b45','#9eaf9e'],glow:['#cbdccf','#e7d9bd','#d6d9e8']}}
   nav={{products:[{label:'Websites',text:'Business websites and focused landing pages.',href:'#services'},{label:'Web applications',text:'Dashboards, tools and custom digital experiences.',href:'#services'},{label:'Selected work',text:'Independent projects from the Kova workbench.',href:'#work'}],links:[{label:'Services',href:'#services'},{label:'Packages',href:'#pricing'},{label:'Process',href:'#process'},{label:'About',href:'#about'},{label:'FAQ',href:'#faq'}],login:null,cta:{label:'Start a project',href:'#contact'}}}
   hero={{title:'Thoughtfully designed.\n*Custom built.*',text:'Kova Digital creates modern websites and custom digital experiences for businesses, startups, creators and individuals — with thoughtful design and practical functionality.',primary:{label:'Explore services',href:'#services'},secondary:{label:'Start a project',href:'#contact'}}}
   accounts={[
    {id:'design',name:'Design',kind:'Creative direction · UI / UX',balance:48},
    {id:'build',name:'Development',kind:'Websites · Tools · Applications',balance:32},
    {id:'launch',name:'Delivery',kind:'Testing · Launch · Support',balance:20}
   ]}
   activity={[
    {id:'a1',date:'01',text:'Discover the idea and define the brief',account:'Design',amount:1,status:'Settled'},
    {id:'a2',date:'02',text:'Shape the experience and build',account:'Development',amount:1,status:'Pending'},
    {id:'a3',date:'03',text:'Test, refine and prepare for launch',account:'Delivery',amount:1,status:'Scheduled'}
   ]}
   fund="Kova Digital · Interactive studio preview"
   benefits={{label:'The Kova approach',text:'A good digital experience should feel *clear to navigate, thoughtful to look at,* and genuinely useful to the people it serves.',stats:[]}}
   features={{label:'How we shape digital experiences',items:[
    {title:'Start with a clear direction',text:'Every project begins with its purpose, audience and requirements. We shape the structure and visual direction around what the experience needs to achieve.'},
    {title:'Make every interaction count',text:'Responsive layouts, considered motion and practical functionality come together to make the experience feel natural across screens.'},
    {title:'Bring the whole experience together',text:'From the first interface to the final details, the build is tested and refined so the finished experience feels consistent and ready to use.'}
   ]}}
   coverage={null} pricing={null} faq={null}
   cta={null}
   operating={{title:'Small details. Better digital experiences.',text:'Kova Digital brings design, development and practical thinking together—so your website or digital product feels considered from the first interaction to the final detail.',link:{label:'Explore the Kova approach',href:'#why'}}}
   resources={{title:'Independent projects from the workbench',items:[
    {title:'Anvil · Browser productivity toolkit',tag:'Personal project',art:'dashboard',href:'https://drphrma.github.io/Anvil/'},
    {title:'AadiOS · Digital interface project',tag:'Personal project',art:'report',href:'https://drphrma.github.io/AadiOS/'},
    {title:'Project PepperVA · Local assistant',tag:'Personal project',art:'multi',href:'https://pepperva.runs-on.dev/'}
   ]}}
   footer={{columns:[
    {title:'Explore',links:[{label:'Services',href:'#services'},{label:'Packages',href:'#pricing'},{label:'Selected work',href:'#work'}]},
    {title:'The studio',links:[{label:'Our approach',href:'#why'},{label:'About the founder',href:'#about'},{label:'FAQs',href:'#faq'}]},
    {title:'Get in touch',links:[{label:'Email Kova Digital',href:'mailto:aadi.in@protonmail.com'},{label:'Instagram',href:'https://instagram.com/by.kovadigital'}]}
   ],legal:'Kova Digital is an independent digital studio. Projects shown are personal projects unless clearly stated otherwise.'}}
  />
  <KovaContent hi={hi}/>
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>);
