let environmentTitle = "The Head on the Door";

let environmentElements = ["Smith", "Gallup", "Porl"];

let mainEntity = {
    name: "The Cure",
    type: "soft border",
    mood: "sad",
    isMoving: true,
    favoriteElement: environmentElements[1]
};

$("#show-clues").click(function() {
    $("#environment-output").html(environmentElements);
});

let clueNumber = 0;

$("#show-clues").click(function() {
    $("#environment-output").html(environmentElements[clueNumber]);

    clueNumber = clueNumber + 1;
});
