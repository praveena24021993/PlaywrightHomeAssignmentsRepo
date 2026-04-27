
function printGender(){
    let colour = 'Brown';

    if (genderType.startsWith("Female")){
        var age ='30';
        let colour ='pink';
        console.log("The colour printed from block is ",colour);
    }

    console.log("The age is",age);

    console.log("The colour printed outside block is ",colour);

    console.log("The type of gender is",genderType);
}

let genderType='Male';

printGender(genderType);