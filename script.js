

var Finished = false;
var Attemps = 38;


var Japanese_Sentence;
var Hiragana_Sentence;
var Romaji_Sentence;
var Translation;
var Word;
var Actual_Word;
var Full_Japanese_Sentence;
var Full_Hiragana_Sentence;
var Full_Romaji_Sentence;


var Answer = "";
var Hidden_Word = "";
var index;
var Counter;


function Start() {
    Get_Elements();
    index = Math.floor(Math.random() * 111);
    Give_Data(index);
}

function Start_Game(){
    Reset();
    // 111 is the amount of values in my array + 1 in my json
    index = Math.floor(Math.random() * 111);
    Give_Data(index);
}

function Reset(){
    Finished = false;
    document.getElementById("Announcement").innerHTML = "";
    Counter = Attemps;
    Hidden_Word.text("");
    Word.text("");
    Translation.text("");
    Actual_Word.text("");
    Full_Japanese_Sentence.text("");
    Full_Hiragana_Sentence.text("");
    Full_Romaji_Sentence.text("");
}

function Get_Elements(){
    Japanese_Sentence = $(".Japanese_Sentence").eq(0);
    Hiragana_Sentence = $(".Hiragana_Sentence").eq(0);
    Romaji_Sentence = $(".Romaji_Sentence").eq(0);
    Translation = $(".Translation").eq(0);
    Word = $(".Word").eq(0);
    Actual_Word = $(".Actual_Word").eq(0);
    Full_Japanese_Sentence = $(".Full_Japanese_Sentence").eq(0);
    Full_Hiragana_Sentence = $(".Full_Hiragana_Sentence").eq(0);
    Full_Romaji_Sentence = $(".Full_Romaji_Sentence").eq(0);
}

function Give_Data(index) {
    $.getJSON("japanese.json", function (data) {

        Answer = data[index].Word;
        if(Finished == false){
            Hidden_Word = Hide(Answer);
            document.getElementById("Word_Indicator").innerHTML = Hidden_Word;
        }
        var cb = document.querySelector("#Hiragana_Checkbox");
        var db = document.querySelector("#Romaji_Checkbox");

        Japanese_Sentence.text(data[index].JP_S);
        if (cb.checked) {
            Hiragana_Sentence.show();
            Hiragana_Sentence.text(data[index].Hiragana_S);
            
        }
        else {
            Hiragana_Sentence.hide();
        }
        if (db.checked) {
            Romaji_Sentence.show();
            Romaji_Sentence.text(data[index].Romaji_S);
        }
        else {
            Romaji_Sentence.hide();
        }

        if(Finished == false){
            return;
        }

        
        Translation.text(data[index].Translation);
        Word.text(data[index].Word);
        

        Full_Japanese_Sentence.text(data[index].F_JP_S);
        Actual_Word.text(data[index].Actual_Word);

        if(cb.checked){
            Full_Hiragana_Sentence.show();
            Full_Hiragana_Sentence.text(data[index].F_Hiragana_S);
        }
        else{
            Full_Hiragana_Sentence.hide();
        }

        if(db.checked){
            Full_Romaji_Sentence.show();
            Full_Romaji_Sentence.text(data[index].F_Romaji_S);
        }
        else{
            Full_Romaji_Sentence.hide();
        }
        
        
    });
}

function Change_Attempts(){
    var value = Number(document.getElementById("Attempt_Field").value);
    if(value == Attemps){
        return;
    }
    if(value > 75 || value < 1){
        return;
    }
    if(isNaN(value)){
        return;
    }

    Attemps = value;
    console.log(Attemps);
    document.getElementById("Attempts").innerHTML = Attemps;
    Start();

}

function Input(hiragana, id){
    if(document.getElementById(id).style.backgroundColor == "green"){
        return;
    }
    else if(document.getElementById(id).style.backgroundColor == "red"){
        return;
    }

    if(Contains(hiragana)){
        document.getElementById(id).style.backgroundColor = "green";
        Hidden_Word = Create_New_String(hiragana);
        document.getElementById("Word_Indicator").innerHTML = Hidden_Word;
        Game_Over();

    }
    else{
        document.getElementById(id).style.backgroundColor = "red";
    }
}

function Contains(hiragana) {
    for(let i = 0; i < Answer.length; i++){
        if(hiragana == Answer[i]){
            return true;
        }
    }
}

function Hide(Word){
    var Hidden_Word = "_ ";
    for(let i = 0; i < Word.length - 1; i++){
        Hidden_Word = Hidden_Word + "_ "
    }
    return Hidden_Word;

}

function Game_Over(){
    if(Hidden_Word.includes("_")){
        return;
    }
    else{
        Finished = true;
        Give_Data(index);
        document.getElementById("Announcement").innerHTML = "YOU HAVE WON!!!!"
    }
}

function Create_New_String(hiragana){
    var New_String = ""
    if(Answer[0] == hiragana){
        New_String = hiragana;
    }
    else{
        New_String = Hidden_Word[0]
    }

    if(Hidden_Word.length == 1){
        return New_String;
    }

    for(let i = 1; i < Hidden_Word.length - 1; i++){
        if(Answer[i] != hiragana){
            New_String = New_String + Hidden_Word[i];
        }
        else{
            New_String = New_String + hiragana;
        }
    }

    return New_String;
}