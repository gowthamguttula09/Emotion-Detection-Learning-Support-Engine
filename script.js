function detectEmotion() {

    let emotion = document.getElementById("emotion").value;

    let emotionText = document.getElementById("emotionText");
    let recommendation = document.getElementById("recommendation");
    let result = document.getElementById("result");

    if (emotion === "") {
        alert("Please select your emotion.");
        return;
    }

    result.style.display = "block";

    switch (emotion) {

        case "Happy":

            emotionText.innerHTML = "😊 You are feeling Happy!";
            recommendation.innerHTML =
                "Great! This is the best time to learn new concepts, practice coding, and solve challenging problems.";

            break;

        case "Sad":

            emotionText.innerHTML = "😔 You are feeling Sad.";
            recommendation.innerHTML =
                "Take a short break, listen to relaxing music, and start with easy learning topics before moving to difficult ones.";

            break;

        case "Stressed":

            emotionText.innerHTML = "😣 You are feeling Stressed.";
            recommendation.innerHTML =
                "Relax for 10 minutes, practice deep breathing, and focus on one topic at a time.";

            break;

        case "Angry":

            emotionText.innerHTML = "😡 You are feeling Angry.";
            recommendation.innerHTML =
                "Avoid studying immediately. Calm yourself first, then continue with light learning activities.";

            break;

        case "Confused":

            emotionText.innerHTML = "😕 You are feeling Confused.";
            recommendation.innerHTML =
                "Watch tutorial videos, revise basic concepts, and practice simple examples.";

            break;

        case "Neutral":

            emotionText.innerHTML = "😐 You are feeling Neutral.";
            recommendation.innerHTML =
                "Maintain your focus and continue your learning with regular practice.";

            break;

    }

    localStorage.setItem("lastEmotion", emotion);

}