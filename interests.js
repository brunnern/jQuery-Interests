// function used to set up the header of the page
const setUP = () => {
    console.log("in setUP");
    $("header").html(`
        <h1>Lego Star Wars Helmet Collection</h1>
        <p>Click on a card to see more information about the set.</p>
    `);
    $("header h1").css({"font-weight": "bold"});
}

// function used to create the cards and style them
const cardsFunc = () => {
    let wrapper = $(".wrapper");
    $(".wrapper").css({"display": "flex", "flex-direction": "row", "flex-wrap": "wrap", "width": "100%", "border": "5px solid grey"});
    legos.forEach((set) => {
        let cardMarup= `
            <div class="card">
                <img class="set_pic" src="./images/${set.number}.png"/>
                <div class="content">
                </div>
            </div>
        `;
        wrapper.append(cardMarup);
    });
    $(".card").css({"float": "right", "width": "300px", "border": "2px solid black", "margin": "10px", "padding": "5px", "background-color": "grey"});
    $(".set_pic").css({"width": "100%"});
    $(".content").css({"text-align": "center"});
}

// function used to implement events and content
const showInfo = () => {
    console.log("in showInfo");
    setUP();
    cardsFunc();
    jQuery.each($(".card"), initialContent);
    $(".card").on("click", function () {
        console.log("in click function");
        let indexOfLego = $(".card").index(this);
        $(this).find(".content").html(`
            <p>Set Number: ${legos[indexOfLego].number}</p>
            <p>Release Year: ${legos[indexOfLego].releaseYear}</p>
            <p>Pieces: ${legos[indexOfLego].pieces}</p>
            <p>Retired: ${legos[indexOfLego].retired}</p>
            <p>Retail Price: $${legos[indexOfLego].retail}</p>
            <p>Current Value: $${legos[indexOfLego].value}</p>
        `);
    });
    $(".card").on("mouseover", function () {
        console.log("in mouseover function");
        $(this).css({"transform": "scale(1.1)", "transition": "all 0.5x ease-in-out", "background-color": "#D3D3D3"});
    });
    $(".card").on("mouseout", function (check) {
        console.log("in mouseout function");
        $(this).css({"transform": "scale(1)", "transition": "all 0.5x ease-in-out", "background-color": "grey"});
        let indexOfLego = $(".card").index(this);
        $(".content").eq(indexOfLego).html(`<h3>${legos[indexOfLego].name}</h3>`);
    });
}

// function used to set the default content for the cards
const initialContent = (index) => {
    console.log("in initialContent");
    $(".content").eq(index).html(`<h3>${legos[index].name}</h3>`);
}

$(document).ready(showInfo);