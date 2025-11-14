const multilineString = `my name is khangelani i am 24 years of age.
I live with my mother and 6 other simblings `;
    console.log(multilineString);

    //Create a function that uses template literals for HTML generation 

    function templateliterals(users){
        return `
        <ul>
            <li>Name:Khangelani</li>
            <li>Surname:Mhlakane</li>
            <li>Age:24</li>
        </ul>
        `;
    }

    //Convert regular functions to arrow functions
    // original function
    function japaneesfarewell(farewell){
        return `Khangelani ${farewell}`;
    }

    //arrow function
    const japaneseFarewell = (farewell) => {
    return `sayonara ${farewell}`;
}

const nums = [1, 2, 3, 4];
const doubled = nums.map(n => n * 2);

console.log(doubled);
