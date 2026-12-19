const pins = [
 {id:1,title:"Cantinho aconchegante",tag:"decoração",img:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"},
 {id:2,title:"Inspiração de moda",tag:"moda",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"},
 {id:3,title:"Arte e criatividade",tag:"arte",img:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=700"},
 {id:4,title:"Café da manhã especial",tag:"receitas",img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700"},
 {id:5,title:"Paisagem para viajar",tag:"viagem",img:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700"},
 {id:6,title:"Fotografia minimalista",tag:"fotografia",img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700"},
 {id:7,title:"Flores delicadas",tag:"decoração",img:"https://images.unsplash.com/photo-1499255107375-1a9b4c7f2b6c?w=700"},
 {id:8,title:"Look casual",tag:"moda",img:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700"},
 {id:9,title:"Mesa criativa",tag:"decoração",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"},
 {id:10,title:"Inspiração de viagem",tag:"viagem",img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700"},
 {id:11,title:"Detalhes artísticos",tag:"arte",img:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700"},
 {id:12,title:"Receita deliciosa",tag:"receitas",img:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700"}
];
const readSaved=()=>JSON.parse(localStorage.getItem("pinterestSaved")||"[]");
const save=(id)=>{let s=readSaved();s=s.includes(id)?s.filter(x=>x!==id):[...s,id];localStorage.setItem("pinterestSaved",JSON.stringify(s));render();};
function card(pin,saved){return `<article class="pin"><a href="#" class="pin-image" onclick="return false"><img src="${pin.img}" alt="${pin.title}" loading="lazy"></a><div class="pin-info"><div><strong>${pin.title}</strong><small>${pin.tag}</small></div><button class="save ${saved?'saved':''}" onclick="save(${pin.id})">${saved?'Salvo':'Salvar'}</button></div></article>`;}
function render(){
 const area=document.getElementById("gallery"); if(!area)return;
 const page=location.pathname.split("/").pop(); const saved=readSaved();
 let list=pins;
 if(page==="salvos.html") list=pins.filter(p=>saved.includes(p.id));
 if(page==="perfil.html") list=pins.filter(p=>saved.includes(p.id));
 if(page==="pesquisa.html"){const q=new URLSearchParams(location.search).get("q")||"";const input=document.getElementById("searchInput");if(input)input.value=q;const title=document.getElementById("resultTitle");if(title)title.textContent=q?`Resultados para “${q}”`:"Resultados da pesquisa";list=pins.filter(p=>(p.title+" "+p.tag).toLowerCase().includes(q.toLowerCase()));}
 area.innerHTML=list.length?list.map(p=>card(p,saved.includes(p.id))).join(""):'<p class="empty">Ainda não há Pins aqui. Volte ao início e salve algumas ideias!</p>';
 const count=document.getElementById("savedCount");if(count)count.textContent=saved.length;
}
render();