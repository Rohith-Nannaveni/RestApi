const testCases = [
    {
        name: "Example A",
        input: ["a","1","334","4","R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334","4"],
            alphabets: ["A","R"],
            special_characters: ["$"],
            sum: "339"
        }
    },
    {
        name: "Example B", 
        input: ["2","a", "y", "4", "&", "-", "*", "5","92","b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2","4","92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103"
        }
    },
    {
        name: "Example C",
        input: ["A","ABcD","DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A","ABCD","DOE"],
            special_characters: [],
            sum: "0"
        }
    }
];


function isNumber(char) {
    return !isNaN(char) && !isNaN(parseFloat(char));
}

function isAlpha(char) {
    return /^[A-Za-z]$/.test(char);
}

function isSpecialChar(char) {
    return !isNumber(char) && !isAlpha(char);
}

function createAlternatingCaps(alphabets) {
    const allChars = [];
    alphabets.forEach(item => {
        for (let char of item) {
            if (isAlpha(char)) {
                allChars.push(char.toLowerCase());
            }
        }
    });
    
    allChars.reverse();
    
    let res = '';
    allChars.forEach((char, index) => {
        if (index % 2 === 0) {
            res += char.toLowerCase();
        } else {
            res += char.toUpperCase();
        }
    });
    
    return res;
}

function processData(data) {
    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    
    data.forEach(item => {
        const itemStr = String(item);
        
        if (isNumber(itemStr)) {
            const num = parseInt(itemStr);
            sum += num;
            
            if (num % 2 === 0) {
                evenNumbers.push(itemStr);
            } else {
                oddNumbers.push(itemStr);
            }
        }
        else if (itemStr.split('').every(char => isAlpha(char))) {
            alphabets.push(itemStr.toUpperCase());
        }
        else if (itemStr.split('').every(char => isSpecialChar(char))) {
            specialCharacters.push(itemStr);
        }
        else {
            for (let char of itemStr) {
                if (isNumber(char)) {
                    const num = parseInt(char);
                    sum += num;
                    
                    if (num % 2 === 0) {
                        evenNumbers.push(char);
                    } else {
                        oddNumbers.push(char);
                    }
                } else if (isAlpha(char)) {
                    alphabets.push(char.toUpperCase());
                } else if (isSpecialChar(char)) {
                    specialCharacters.push(char);
                }
            }
        }
    });
    
    const concatString = createAlternatingCaps(alphabets);
    
    return {
        odd_numbers: oddNumbers,
        even_numbers: evenNumbers,
        alphabets: alphabets,
        special_characters: specialCharacters,
        sum: sum.toString(),
        concat_string: concatString
    };
}



console.log("Running tests...\n");

testCases.forEach((testcase,index) =>{
    console.log(`Test ${index + 1}: ${testcase.name}`);
    console.log(`Input: ${JSON.stringify(testcase.input)}`);

    const res = processData(testcase.input)

    console.log("output: ")

    console.log(`  Odd numbers: ${JSON.stringify(res.odd_numbers)}`);
    console.log(`  Even numbers: ${JSON.stringify(res.even_numbers)}`);
    console.log(`  Alphabets: ${JSON.stringify(res.alphabets)}`);
    console.log(`  Special characters: ${JSON.stringify(res.special_characters)}`);
    console.log(`  Sum: ${res.sum}`);
    console.log(`  Concat string: ${res.concat_string}`);
    console.log(`---`);
})

console.log("Check for testing status!")