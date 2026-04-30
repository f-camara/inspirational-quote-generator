const randomQuote = () => {

    let quoteSelected = Math.floor(Math.random() * 50);

    switch (quoteSelected) {
        case 0:
            return "The only way to do great work is to love what you do - Steve Jobs";
            break;
        case 1:
            return "Success is not final, failure is not fatal: It is the courage to continue that counts - Winston Churchill";
            break;
        case 2:
            return "Believe you can and you're halfway there - Theodore Roosevelt";
            break;
        case 3:
            return "The future belongs to those who believe in the beauty of their dreams - Eleanor Roosevelt";
            break;
        case 4:
            return "Don't watch the clock; do what it does. Keep going - Sam Levenson";
            break;
        case 5:
            return "The only limit to our realization of tomorrow will be our doubts of today - Franklin D. Roosevelt";
            break;
        case 6:
            return "The best way to predict the future is to create it - Peter Drucker";
            break;
        case 7:
            return "You miss 100% of the shots you don't take - Wayne Gretzky";
            break;
        case 8:
            return "The harder you work for something, the greater you'll feel when you achieve it - Unknown";
            break;
        case 9:
            return "Don't be afraid to give up the good to go for the great - John D. Rockefeller";
            break;
        case 10:
            return "I find that the harder I work, the more luck I seem to have - Thomas Jefferson";
            break;
        case 11:
            return "Success is not how high you have climbed, but how you make a positive difference to the world - Roy T. Bennett";
            break;
        case 12:
            return "The only place where success comes before work is in the dictionary - Vidal Sassoon";
            break;
        case 13:
            return "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart - Roy T. Bennett";
            break;
        case 14:
            return "The secret of getting ahead is getting started - Mark Twain";
            break;
        case 15:
            return "Success usually comes to those who are too busy to be looking for it - Henry David Thoreau";
            break;
        case 16:
            return "Opportunities don't happen. You create them - Chris Grosser";
            break;
        case 17:
            return "Don't let yesterday take up too much of today - Will Rogers";
            break;
        case 18:
            return "The only way to achieve the impossible is to believe it is possible - Charles Kingsleigh";
            break;
        case 19:
            return "Success is not in what you have, but who you are - Bo Bennett";
            break;
        case 20:
            return "The harder the conflict, the greater the triumph - George Washington";
            break;
        case 21:
            return "Success is not about how much money you make, but about the difference you make in people's lives - Michelle Obama";
            break;
        case 22:
            return "The only limit to our realization of tomorrow will be our doubts of today - Franklin D. Roosevelt";
            break;
        case 23:
            return "Don't be afraid to give up the good to go for the great - John D. Rockefeller";
            break;
        case 24:
            return "I find that the harder I work, the more luck I seem to have - Thomas Jefferson";
            break;
        case 25:
            return "Success is not how high you have climbed, but how you make a positive difference to the world - Roy T. Bennett";
            break;
        case 26:
            return "The only place where success comes before work is in the dictionary - Vidal Sassoon";
            break;
        case 27:
            return "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart - Roy T. Bennett";
            break;
        case 28:
            return "The secret of getting ahead is getting started - Mark Twain";
            break;
        case 29:
            return "Success usually comes to those who are too busy to be looking for it - Henry David Thoreau";
            break;
        case 30:
            return "Opportunities don't happen. You create them - Chris Grosser";
            break;
        case 31:
            return "Don't let yesterday take up too much of today - Will Rogers";
            break;
        case 32:
            return "The only way to achieve the impossible is to believe it is possible - Charles Kingsleigh";
            break;
        case 33:
            return "Success is not in what you have, but who you are - Bo Bennett";
            break;
        case 34:
            return "The harder the conflict, the greater the triumph - George Washington";
            break;
        case 35:
            return "Success is not about how much money you make, but about the difference you make in people's lives - Michelle Obama";
            break;
        case 36:
            return "The only limit to our realization of tomorrow will be our doubts of today - Franklin D. Roosevelt";
            break;
        case 37:
            return "Don't be afraid to give up the good to go for the great - John D. Rockefeller";
            break;
        case 38:
            return "I find that the harder I work, the more luck I seem to have - Thomas Jefferson";
            break;
        case 39:
            return "Success is not how high you have climbed, but how you make a positive difference to the world - Roy T. Bennett";
            break;
        case 40:
            return "The only place where success comes before work is in the dictionary - Vidal Sassoon";
            break;
        case 41:
            return "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart - Roy T. Bennett";
            break;
        case 42:
            return "The secret of getting ahead is getting started - Mark Twain";
            break;
        case 43:
            return "Success usually comes to those who are too busy to be looking for it - Henry David Thoreau";
            break;
        case 44:
            return "Opportunities don't happen. You create them - Chris Grosser";
            break;
        case 45:
            return "Don't let yesterday take up too much of today - Will Rogers";
            break;
        case 46:
            return "The only way to achieve the impossible is to believe it is possible - Charles Kingsleigh";
            break;
        case 47:
            return "Success is not in what you have, but who you are - Bo Bennett";
            break;
        case 48:
            return "The harder the conflict, the greater the triumph - George Washington";
            break;
        case 49:
            return "Success is not about how much money you make, but about the difference you make in people's lives - Michelle Obama";
            break;
        default:
            return "The only way to do great work is to love what you do - Steve Jobs";
    }
};

    document.getElementById("quoteButton").addEventListener("click", () => {
        let quote = randomQuote();
        document.getElementById("quoteDisplay").innerHTML = quote;
    });