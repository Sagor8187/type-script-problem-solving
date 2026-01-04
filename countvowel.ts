let text: string = "bangladesh"

for (let i:number = 0; i < text.length;i++){
    if( text[i] === 'a' || text[i] === 'e' || text[i] === 'i' || text[i] === 'o' || text[i] === 'u'){
        let vowels = text[i]
        console.log(vowels)
    }
    
}