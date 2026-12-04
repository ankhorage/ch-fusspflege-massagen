export const routes = [
 ['home','',''],['feet','fusspflege','foot-care'],['hands','manicure','manicure'],['massage','massagen','massage'],['visits','hausbesuche','home-visits'],['prices','preise','prices'],['gifts','gutscheine','gift-vouchers'],['about','ueber-mich','about'],['contact','kontakt','contact'],['legal','impressum','legal-notice'],['privacy','datenschutz','privacy']
] as const;
export const services = [
 ['feet','footCare',80],['feet','combo',130],['feet','footPolish',10],['feet','prosthetic',30,true],['feet','footParaffin',30],['feet','french',95],['feet','brace',80],['feet','braceMove',25],
 ['hands','classic',55],['hands','deluxe',75],['hands','short',40],['hands','combo',130],['hands','handParaffin',25],['hands','handPolish',30],
 ['massage','reflex',95],['massage','lymph',100],['massage','body',100],['massage','back',60]
] as const;
export const practice = {name:'Barbara Seitz',street:'Römerhofstrasse 32',town:'8542 Wiesendangen',phone:'079 310 30 11',tel:'tel:+41793103011'};