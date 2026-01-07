function duplicate(str:string){
    let result:string =""
    for(let char of str){
        if(!result.includes(char)){
            result+=char
        }
    }
    return result
}
let data:string = duplicate("programming")
console.log(data)