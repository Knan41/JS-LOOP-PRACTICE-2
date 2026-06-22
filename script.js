//          Tapşırıq 1: 
//  let soz = "Proqramlasdirma" string-i verilib.
//  Bu sözün içində neçə dənə "r" hərfi olduğunu tapıb konsola çap edən dövr qurun.

let soz = "Proqramlasdirma";
let say = 0;

for (i = 0; i < soz.length; i++) if (soz[i] === "r") say++;
console.log(say);


//         Tapşırıq 2 : 
// let cumle = "Bu gun hava cox gozeldir" string-i verilib. Dövr vasitəsilə içindəki bütün 
// boşluqları silərək tamamilə bitişik yeni bir string ("Bugunhavacoxgozeldir") yaradın.

let cumle = "Bu gun hava cox gozeldir"

let boslug = ''

for(i=0; i<cumle.length; i++) if (cumle[i] !== ' ') boslug+=cumle[i];

console.log(boslug);

// console.log(cumle.replaceAll(' ' ,''));


//        Tapşırıq 3: 
//Verilmiş ədədin (məsələn, 17) "sadə ədəd" (yalnız 1-ə və özünə qalıqsız bölünən) olub-olmadığını tapın.

let eded = 9;
let sade = true;

for(i=2; i<eded;i++) if(eded % i ===0) sade = false; 

if(sade)console.log('sadedir'); else console.log('sade deyil');
