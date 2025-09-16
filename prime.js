function prime(){
    let random=Math.floor(Math.random()*100)+1;
    let dis=document.getElementById('random');
    dis.value=random;
    let c=0;
    for(let i=2;i<=random+1;i++){
        if (random%i==0){
            c++;
        }

    }
    if (c==1){
        let p=document.getElementById('prime');
        p.textContent='number is prime'
    }
    else{
       let p=document.getElementById('prime');
        p.textContent='number is not prime' 
    }

    
}