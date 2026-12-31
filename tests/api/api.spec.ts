/* //post - create repo 
//get - fetch 
//delete 

import { test,expect } from '@playwright/test';

test.describe.serial("Github Api Testing",()=>{
 const apirequestheaders ={
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer  token',
        'Content-Type': 'application/json'
     }
     const apicreaterepo={
        "name": "PlaywrightAPI-Automation-repo-create"
     }
     const repoownername = "Trainer-R";
test("Create a repo in github",async({request})=>{
    
     
     //endpoint,header,body
     const response = await request.post(
        'https://api.github.com/user/repos',{
            headers: apirequestheaders,
            data:apicreaterepo
        }
    
     );
      await expect(response.status()).toBe(201);

    

      const responsebody = await response.json();
      const reponame = await responsebody.name;
      await expect(reponame).toBe(apicreaterepo.name);
     // console.log(reponame);
      const repoowner = await responsebody.owner.login;
      await expect(repoowner).toBe(repoownername);
     // console.log(repoowner);
    //   console.log(responsebody);
    
});

test("get repo information",async({request})=>{
     const endpoint = 'https://api.github.com/repos/${repoownername}/${apicreaterepo.name}';
     //endpoint,header,body
     const response = await request.get(
        endpoint,{
            headers: apirequestheaders
        }
    
     );
      await expect(response.status()).toBe(200);

     const responsebody = await response.json();
       const reponame = await responsebody.name;
       await expect(reponame).toBe(apicreaterepo.name);
     // console.log(reponame);
      const repoowner = await responsebody.owner.login;
      await expect(repoowner).toBe(repoownername);
      //console.log(repoowner);
    //   console.log(responsebody);
})

test("update repo",async({request})=>{
    
     const apicreaterepo={
        "description": "PlaywrightAPI-Automation-repo-create via automation",
        "private": true
     }

     const response = await request.patch(
        'https://api.github.com/repos/Trainer-R/PlaywrightAPI-Automation-repo-create',{
            headers: apirequestheaders,
            data:apicreaterepo
        }
     )

     await expect(response.status()).toBe(200);
     const responsebody = await response.json();
       const reponame = await responsebody.name;
       await expect(reponame).toBe(apicreaterepo.name);
     // console.log(reponame);
      const repoowner = await responsebody.owner.login;
      await expect(repoowner).toBe(repoownername);
     // console.log(repoowner);
      const repotype = await responsebody.private;
      await expect(repotype).toBe(apicreaterepo.private);
    //  console.log(repotype);
    //  console.log(responsebody);
})

test("Delete a repo",async({request})=>{

    await new Promise(resolve => setTimeout(resolve, 5000));
    const apirequestheaders ={
        'Accept': 'application/vnd.github+json',
        'Authorization': 'Bearer  token',
        'X-GitHub-Api-Version': '2026-03-10'
    }

    const response = await request.delete('https://api.github.com/repos/Trainer-R/PlaywrightAPI-Automation-repo-create',{
        headers: apirequestheaders
    })

    await expect(response.status()).toBe(204);
})

}); */