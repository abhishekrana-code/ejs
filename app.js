const express = require('express');
const app =express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

const posts = [
    {
        username: "abhishek",
        image: "https://instagram.fixr1-1.fna.fbcdn.net/v/t51.82787-15/653468681_18093369367866171_2862086749328161338_n.webp?_nc_cat=107&ig_cache_key=Mjk2OTk4MjkwMzk2ODU1OTExNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTA4MC5zZHIuQzMifQ%3D%3D&_nc_ohc=OcQydP36LBcQ7kNvwHP34Sx&_nc_oc=Adrjzqvw5-FuoUldxBNUilvpGubFAEXYPtZDW1zxtP-pDEOLsCL4AXFFAdyVxeL6KQKtutDGs5oQr_xE1GUo54FF&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.fixr1-1.fna&_nc_gid=ZPMiudXGjaqxJBXoaCYF-g&_nc_ss=8&oh=00_AfxfducrmREDPgt_Y4t_lQNY9dVH-KeISk_30LlPd-zDbA&oe=69C1DEBE",
        caption: "Beautiful day 🌄"
    },
    {
        username: "satyam",
        image: "https://instagram.fixr5-1.fna.fbcdn.net/v/t51.82787-15/576086513_17955767130001881_5316384128158307024_n.webp?_nc_cat=108&ig_cache_key=Mzc2Mjc1NDQ0NzY2NDczMjM2OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTA4Mi5zZHIuQzMifQ%3D%3D&_nc_ohc=Mb5FAnZ_-FYQ7kNvwGtjmxh&_nc_oc=AdqYP_CR2IkZdy4dlc3D3pe_pTgd9WSChehRlf01CRu_CGqE2n8bEz5J_VFFXsFTpcrqqAd67BqgHf8WGv6R9Nnq&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.fixr5-1.fna&_nc_gid=ALbMY0755ub10tR_Nbk9sg&_nc_ss=8&oh=00_AfyRBbmWtWxChAuDYzbRDtLUt0hUQvs3iN5gbFZFfD1h9Q&oe=69C1D145",
        caption: "Chilling with friends 😎"
    },
    {
        username: "Ankit",
        image: "https://instagram.fixr1-3.fna.fbcdn.net/v/t51.82787-15/539383553_18075490805475760_3284186861258701204_n.webp?_nc_cat=109&ig_cache_key=MzcwODQ4NDk5MDc5NzAwNzYyNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=xme48SBu6HMQ7kNvwGiYRFs&_nc_oc=AdqJxIaRXARmOkBB3Bws2IaKUOunI7G6K68uR1JWn0iUevhHIlnrWWEHJJsWM-3fftZGinXGar-zKMAE9IfNnJ39&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.fixr1-3.fna&_nc_gid=_Si-sE5znabAWScB5TEfCA&_nc_ss=8&oh=00_Afz6ajLVbWaQd8b2B_wHI1ldLtPK1uZkHdQDuxeBMBLaCA&oe=69C1F09D",
        caption: "Life is good ❤️"
    }
]
app.get('/',(req,res)=>{
    res.render('feed',{posts})
})
app.listen(3000,()=>{
    console.log("server is running on port 3000");  
})