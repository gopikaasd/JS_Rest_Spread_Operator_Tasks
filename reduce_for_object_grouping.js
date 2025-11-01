
// reduce for Object Grouping (Challenge)
// 👉 Count how many students passed and failed:

const scores = [80, 45, 60, 30, 90];
// Expected: { pass: 3, fail: 2 }

const results=scores.reduce((status,score) =>{

    if (score >=50){
        status.pass++;
    }
    else{
        status.fail++;
    }
    return status;
},{pass :0,fail:0});

console.log(results);