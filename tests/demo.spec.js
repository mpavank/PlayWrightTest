import{test,expect} from'@playwright/test'

test('Static Table',async({page})=>{

await page.goto('https://omayo.blogspot.com/')

const   rows=await page.locator('//table//tr');
const   rowcount=await rows.count();
console.log('total rows',rowcount);//8
/*
for(let i=0;i<rowcount;i++){
 const cols=await rows.nth(i).locator('td');
const  colcount=await cols.count();
for(let j=0;j<colcount;j++){

const  text=await cols.nth(j).textContent();

process.stdout.write(text," ");
}
console.log();
}*/

// print first colum names
/*
for(let i=1;i<rowcount;i++){
const  name=await rows.nth(i).locator('td').nth(0).textContent();
console.log(name);
}*/

// specific name age print
/*
for(let i=1;i<rowcount;i++){
   const  name=await rows.nth(i).locator('td').nth(0).textContent();
   if(name.trim().toLowerCase()==="praveen"){
     const  age= await rows.nth(i).locator('td').nth(1).textContent();
     console.log('Praveen Age is :',age);
   } 
}
*/


const  headers=await page.locator('th');
const   colcount=await headers.count();

console.log('total coloums :', colcount);

await page.waitForTimeout(5000);//5 sec
})
