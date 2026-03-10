import json
import random

def generate_sentence(difficulty):
    easy_fragments = [
        "The sun shines bright today.", "I love to eat fresh apples.", "Cats like to play with yarn.", 
        "Birds fly high in the sky.", "A dog is a loyal friend.", "The grass is green and soft.", 
        "We swim in the blue pool.", "She has a red balloon.", "Reading books is fun for all.", 
        "The bus stops at the corner.", "Milk is good for your bones.", "Trees grow tall in the yard.",
        "Rain falls on the dry ground.", "I can jump over the log.", "My mom makes sweet cakes.", 
        "Stars twinkle in the dark.", "The fish swims in the tank.", "Put your hat on your head.", 
        "Open the door for the cat.", "He runs fast to the park."
    ]
    
    medium_fragments = [
        "Walking through the dense forest, we discovered a hidden waterfall that sparkled in the sunlight.",
        "The old library was filled with the scent of ancient parchment and the quiet whisper of turning pages.",
        "Exploring the city streets at night reveals a vibrant world of neon lights and bustling night markets.",
        "Mountaineering requires great physical strength and a steady mind to overcome the steepest of slopes.",
        "Photography is the art of capturing a single moment in time and preserving it forever for others to see.",
        "The chef prepared a delicious meal using only the freshest ingredients from the local farmers market.",
        "Ocean waves crash against the rocky shore, creating a soothing sound that helps people relax and sleep.",
        "Astronomy allows us to look back in time and witness the birth of stars in distant galaxies far away.",
        "Gardening is a rewarding hobby that teaches patience and provides a sense of accomplishment when flowers bloom.",
        "Music has the power to transcend language barriers and connect people from different cultures around the world."
    ]
    
    hard_fragments = [
        "The meticulous researcher spent years documenting every detail; consequently, the final report was widely acclaimed.",
        "Philosophical debates often center on the nature of reality; however, consensus remains an elusive goal for many.",
        "Technological advancements have revolutionized the way we communicate; nonetheless, face-to-face interaction remains vital.",
        "Although the architectural design was considered avant-garde, it integrated perfectly with the surrounding environment.",
        "The biological diversity found in tropical rainforests is staggering; unfortunately, these ecosystems are under threat.",
        "Persistence is key to mastering any complex skill; furthermore, consistent practice is the foundation of excellence.",
        "While some prefer the structure of classical music, others find inspiration in the improvisational nature of jazz.",
        "The sophisticated algorithm processed millions of data points; as a result, the prediction accuracy was unparalleled.",
        "Eloquent speakers possess the ability to persuade audiences; nevertheless, actions often speak louder than words.",
        "Comprehensive strategies are necessary for long-term success; indeed, planning is just as important as execution."
    ]
    
    very_hard_fragments = [
        "The complex equation, (x + y)^2 / z = 42, required advanced calculus to solve; moreover, the variables were interdependent.",
        "In the year 2025, the global population reached 8.2 billion; this growth presents challenges for resource management (e.g., water).",
        "The software update [v4.2.1] addressed critical bugs; specifically, it fixed the error: 'NullPointerException' at line 404.",
        "Encryption uses public/private key pairs (RSA-2048) to secure data; therefore, unauthorized access is virtually impossible.",
        "The 100-meter dash world record is 9.58 seconds; achieving such speed requires elite-level training and genetic gifts.",
        "Financial markets (NYSE, NASDAQ) fluctuate based on economic indicators; for instance, the CPI rose by 0.5% last month.",
        "Quantum mechanics describes the behavior of particles at the subatomic level; however, it often defies common intuition.",
        "The budget was exactly $1,250,500.75; approximately 15% was allocated for R&D (Research and Development) activities.",
        "Cybersecurity protocols, such as TLS 1.3 and WPA3, are essential; they protect users from sophisticated 'Man-in-the-Middle' attacks.",
        "To compile the source code, use: 'gcc -O3 main.c -o app'; make sure you have the 'build-essential' package installed."
    ]
    
    if difficulty == "easy":
        return random.choice(easy_fragments)
    elif difficulty == "medium":
        return random.choice(medium_fragments)
    elif difficulty == "hard":
        return random.choice(hard_fragments)
    else:
        return random.choice(very_hard_fragments)

def generate_text(difficulty, min_lines, max_lines):
    lines_count = random.randint(min_lines, max_lines)
    # A line is roughly 10 words. Let's aim for a certain word count range.
    # We will join sentences until we reach the approximate word count.
    target_word_count = lines_count * 10
    
    text_parts = []
    current_word_count = 0
    
    while current_word_count < target_word_count:
        sentence = generate_sentence(difficulty)
        text_parts.append(sentence)
        current_word_count += len(sentence.split())
        
    return " ".join(text_parts)

def generate_challenges():
    challenges = []
    
    for i in range(1, 1001):
        if i <= 200:
            difficulty = "easy"
            text = generate_text(difficulty, 1, 5)
            topic = f"Easy Session {i}"
        elif i <= 500:
            difficulty = "medium"
            text = generate_text(difficulty, 7, 15)
            topic = f"Intermediate Challenge {i}"
        elif i <= 800:
            difficulty = "hard"
            text = generate_text(difficulty, 20, 40)
            topic = f"Advanced Mastery {i}"
        else:
            difficulty = "very hard"
            text = generate_text(difficulty, 50, 80)
            topic = f"Elite Endurance {i}"
            
        challenges.append({
            "id": i,
            "level": i,
            "difficulty": difficulty,
            "topic": topic,
            "text": text
        })
        
    return challenges

if __name__ == "__main__":
    challenges = generate_challenges()
    with open("public/data/challenges.json", "w") as f:
        json.dump(challenges, f, indent=2)
    print(f"Generated {len(challenges)} challenges.")
