const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));


const USER_DETAILS = {
    full_name: "rohith_n",
    birth_date: "09092004",
    email: "rohith.nannaveni@gmail.com",
    roll_number: "22BCE9393"
};

function isNumber(char) {
    return !isNaN(char) && !isNaN(parseFloat(char));
}

function isAlpha(char) {
    return /^[A-Za-z]$/.test(char);
}

function isSpecialChar(char) {
    return !isNumber(char) && !isAlpha(char);
}

function createAlternatingString(alphabets) {
    const chars = [];
    alphabets.forEach(item => {
        for (let char of item) {
            if (isAlpha(char)) {
                chars.push(char.toLowerCase());
            }
        }
    });

    chars.reverse();

    let res = '';
    chars.forEach((char, index) => {
        res += index % 2 === 0 ? char.toLowerCase() : char.toUpperCase();
    });

    return res;
}

app.post('/bfhl', (req, res) => {
    try {
        console.log('POST /bfhl - Request received');
        console.log('Content-Type:', req.headers['content-type']);
        console.log('Request body:', req.body);

        if (!req.body) {
            return res.status(400).json({
                is_success: false,
                error: "Request body is missing"
            });
        }

        const { data } = req.body;

        if (!data) {
            return res.status(400).json({
                is_success: false,
                error: "Missing 'data' field in request body"
            });
        }

        if (!Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "'data' must be an array"
            });
        }

        console.log('Processing data:', data);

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

        const concatString = createAlternatingString(alphabets);
        const userId = `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`;

        const response = {
            is_success: true,
            user_id: userId,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: sum.toString(),
            concat_string: concatString
        };

        console.log('Response:', JSON.stringify(response, null, 2));
        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error",
            details: error.message
        });
    }
});

app.get('/bfhl', (req, res) => {
    console.log('GET /bfhl - Request received');
    res.status(200).json({ operation_code: 1 });
});

app.get('/', (req, res) => {
    res.status(200).json({
        message: "BFHL API is running",
        endpoints: {
            post: "/bfhl - Process data array",
            get: "/bfhl - Get operation code"
        },
        status: "Server is healthy"
    });
});

app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        is_success: false,
        error: "Internal server error",
        details: error.message
    });
});

app.use((req, res) => {
    console.log(`404 - Route not found: ${req.method} ${req.url}`);
    res.status(404).json({
        is_success: false,
        error: "Route not found",
        available_routes: [
            "POST /bfhl",
            "GET /bfhl", 
            "GET /"
        ]
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
