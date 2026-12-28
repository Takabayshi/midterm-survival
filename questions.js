const chapters=[
["Clauses","🧩",[
["What must every clause contain?",["A subject and a verb","Two verbs","A conjunction","An adjective"],0,"A clause always has a subject (who or what) and a verb (action or state)."],
["Which is an independent clause?",["Because I was sleepy","Although I studied","I passed the test.","When the class ended"],2,"An independent clause expresses a complete thought and can stand alone."],
["Which is a dependent clause?",["She loves English.","If I have time","We studied together.","The class began."],1,"'If I have time' has a subject and verb but needs another clause to complete the thought."],
["Which word can introduce a dependent clause?",["And","Or","But","Although"],3,"Although is a subordinating conjunction. It introduces a dependent clause."],
["Complete the fragment: 'Because I was hungry, …'",["I bought a snack.","because it was late.","although I was tired.","when I got home."],0,"Adding an independent clause makes the thought complete. Snacks secured!"],
["How many clauses are in 'When class ended, we went home'?",["One","Two","Three","Four"],1,"'When class ended' is dependent; 'we went home' is independent. Two clauses."]]],
["Sentence structures","✏️",[
["Which sentence is simple?",["I studied, and she slept.","Because I studied, I passed.","My friends and I love coffee.","I was tired, but I studied."],2,"A simple sentence has one independent clause. A subject can include more than one person."],
["'I wanted to sleep, but I had to study.' What type is this?",["Complex","Compound","Simple","Compound-complex"],1,"Two independent clauses joined by 'but' make a compound sentence."],
["Which is NOT a FANBOYS conjunction?",["Yet","Nor","So","Because"],3,"FANBOYS stands for For, And, Nor, But, Or, Yet, So. Because is subordinating."],
["Which sentence is complex?",["Although I was tired, I studied.","I studied English.","I studied, and I passed.","I studied, but I was tired."],0,"A complex sentence has one independent clause and at least one dependent clause."],
["Which is punctuated correctly?",["When class ended we left.","When, class ended we left.","When class ended, we left.","When class, ended we left."],2,"Put a comma after an introductory dependent clause."],
["A compound-complex sentence needs…",["One independent clause only","Two dependent clauses only","One independent and one dependent clause","At least two independent and one dependent clause"],3,"It combines compound and complex structures: at least two independent clauses and one dependent clause."]]],
["Comparison paragraphs","⚖️",[
["What does a comparison paragraph discuss?",["Only the past","Similarities and/or differences","Random opinions","Only instructions"],1,"A comparison paragraph explains how two subjects are alike, different, or both."],
["Which transition shows similarity?",["However","Unlike","Similarly","Whereas"],2,"Similarly links ideas that are alike. Think 'same energy.'"],
["Which word shows contrast?",["Whereas","Also","Likewise","Both"],0,"Whereas shows a difference between two ideas."],
["Fill in: Online learning is flexible, ___ classroom learning offers face-to-face interaction.",["similarly","also","both","whereas"],3,"Whereas contrasts the two modes of learning."],
["Which sentence states a similarity?",["Unlike cats, dogs bark.","Both cats and dogs can be pets.","Dogs bark, whereas cats meow.","Cats are smaller than many dogs."],1,"Both introduces something the two subjects have in common."],
["Which is a suitable topic sentence for a comparison paragraph?",["My phone is charged.","For example, my friend walks.","Online and classroom learning have similarities and differences.","I have a new pencil."],2,"A topic sentence introduces the two subjects and the main comparison."]]],
["Opinion paragraphs","💭",[
["Which is an opinion?",["Cambodia is in Southeast Asia.","The Earth orbits the Sun.","A week has seven days.","Students should have fewer assignments."],3,"An opinion expresses a personal judgment or belief. People may disagree."],
["Which is a fact?",["English is the best subject.","Cambodia is in Southeast Asia.","Coffee is better than tea.","Exams are too difficult."],1,"A fact can be checked and verified."],
["What should support an opinion?",["Reasons, explanations and examples","Only emojis","Unrelated facts","'Trust me bro'"],0,"Give reasons, explain them, and use examples to make your opinion convincing."],
["Which phrase introduces your opinion?",["For example","In addition","In my opinion","As a result"],2,"'In my opinion' clearly signals your position."],
["Which phrase introduces an example?",["In conclusion","However","Therefore","For instance"],3,"For instance introduces a specific example that supports your point."],
["Which is best for ending an opinion paragraph?",["For these reasons, I believe that…","First of all…","For example…","Another reason is…"],0,"A concluding sentence restates your position and closes the paragraph."]]],
["Paragraph coherence","🔗",[
["What is coherence?",["Using long words","Connecting ideas logically","Writing without commas","Writing many unrelated ideas"],1,"Coherence means ideas are organized and connected so the reader can follow them."],
["What does unity mean in a paragraph?",["Every sentence has seven words","Use the same word repeatedly","All sentences support one main idea","Write only one sentence"],2,"Unity keeps every supporting sentence focused on the paragraph's central topic."],
["Which sentence does NOT fit a paragraph about learning English?",["English improves communication.","English helps with job opportunities.","English gives access to resources.","My crush finally replied."],3,"The crush update is unrelated to learning English. Save it for the group chat!"],
["Which transition signals cause and effect?",["Therefore","Moreover","For example","Similarly"],0,"Therefore introduces a result or consequence."],
["Which set of words shows chronological order?",["However, unlike, whereas","First, next, finally","Both, similarly, likewise","For example, specifically"],1,"Chronological order arranges ideas by time or sequence."],
["What is the usual order of a paragraph?",["Conclusion, topic, support","Support, conclusion, topic","Topic sentence, supporting sentences, concluding sentence","Example, conclusion, unrelated idea"],2,"Introduce your main idea, develop it with support, then conclude."]]]
];

// Extra revision questions: use the same five lesson topics, with more application practice.
const challenge=[
[
["Which group of words is a phrase, not a clause?",["While the teacher was speaking","Under the large tree","The students were listening","Because we arrived early"],1,"A clause needs both a subject and a verb. 'Under the large tree' has neither a subject performing an action nor a verb."],
["In 'Although Sara was nervous, she answered confidently,' which part is independent?",["Although Sara was nervous","Sara was nervous, she","She answered confidently","Although"],2,"'She answered confidently' can stand alone as a complete sentence."],
["What makes 'When the lights went out' dependent?",["It begins with 'when' and leaves the thought unfinished.","It has no subject.","It has no verb.","It contains too many words."],0,"The subject is 'the lights' and the verb is 'went out'. The word 'when' makes us expect another event."],
["Identify the subject and verb in 'Because the students arrived late'.",["Subject: because; verb: arrived","Subject: late; verb: arrived","Subject: students; verb: late","Subject: the students; verb: arrived"],3,"The students perform the action 'arrived'. 'Because' is the subordinating conjunction."],
["Which is a complete sentence rather than a fragment?",["After we finished the assignment.","Unless the teacher explains the answer.","We will review the lesson before we sleep.","While the class was taking notes."],2,"'We will review the lesson' is an independent clause; 'before we sleep' adds a dependent clause."],
["Which clause expresses a condition?",["Because the library was closed","If we finish early","Although the task was difficult","When the train arrived"],1,"'If' introduces a condition: one event depends on another."],
["How many independent clauses are in 'If you have time, read the chapter, and I will prepare the notes'?",["None","One","Three","Two"],3,"'Read the chapter' is an imperative independent clause (the subject 'you' is understood). 'I will prepare the notes' is another independent clause."],
["Choose the best way to repair 'Although the exam was difficult.'",["Although the exam was difficult, we answered every question.","Although the exam was difficult, because we studied.","Although the difficult exam.","Although the exam was difficult, when it ended."],0,"A dependent clause must be attached to a complete independent clause. 'We answered every question' supplies that thought."],
["In 'I will text you after I finish class,' what is 'after I finish class'?",["An independent clause","A compound sentence","A dependent clause that shows time","A phrase without a verb"],2,"It has a subject and verb, begins with 'after', and tells us when the texting will happen."]
],
[
["'Lina packed her bag and walked to class.' What sentence type is this?",["Compound","Complex","Compound-complex","Simple"],3,"There is one subject, Lina, with two coordinated verbs. One independent clause means it is simple."],
["Which pattern describes 'My brother works in Phnom Penh'?",["S + V + O","S + V + A","S + V + C","S + V + O + O"],1,"My brother is the subject, works is the verb, and in Phnom Penh is an adverbial of place."],
["Which pattern describes 'The lecture was interesting'?",["S + V + C","S + V + O","S + V + A","S + V"],0,"'Interesting' describes the subject after the linking verb 'was', so it is a subject complement."],
["Which sentence correctly uses a semicolon to form a compound sentence?",["Because I was tired; I went home.","I revised; before the test.","I revised the chapter; my friend practiced writing.","I revised; and my notes."],2,"A semicolon can join two closely related independent clauses without a coordinating conjunction."],
["Choose the correct FANBOYS conjunction: 'The classroom was hot, ___ we opened the windows.'",["yet","nor","or","so"],3,"'So' introduces the result of the hot classroom: opening the windows."],
["Which sentence is compound-complex?",["I cooked and cleaned after school.","Although I felt nervous, I spoke clearly, and my classmates listened.","Because it rained, we waited inside.","The rain stopped, and we walked home."],1,"There is one dependent clause ('Although I felt nervous') and two independent clauses."],
["Choose the correctly punctuated complex sentence.",["I stayed home because I was sick.","I stayed home, because, I was sick.","Because I was sick I, stayed home.","I stayed home because, I was sick."],0,"Generally no comma is required when a dependent reason clause follows the independent clause."],
["Which conjunction gives a choice between alternatives?",["For","Yet","Or","Nor"],2,"In FANBOYS, 'or' offers a choice between alternatives."],
["'While I studied, my sister cooked dinner, but my brother watched TV.' How many ICs and DCs?",["1 IC, 2 DCs","1 IC, 1 DC","3 ICs, 0 DCs","2 ICs, 1 DC"],3,"'While I studied' is dependent; 'my sister cooked dinner' and 'my brother watched TV' are both independent."]
],
[
["Which sentence is best as a topic sentence for a comparison of city and countryside life?",["Cities have traffic every morning.","City life and countryside life differ in transportation and lifestyle.","In conclusion, both places have benefits.","My grandmother has a beautiful garden."],1,"This topic sentence names both subjects and identifies the specific aspects to compare."],
["Choose the best comparison transition: 'Both buses and trains carry passengers. ___, both can reduce the need for private cars.'",["Similarly","Nevertheless","Unlike","In contrast"],0,"'Similarly' continues the discussion of things the two forms of transport have in common."],
["Which sentence uses 'unlike' correctly?",["Unlike buses and trains both carry passengers.","Buses unlike can carry more passengers.","Unlike motorcycles, buses can carry many passengers at once.","Unlike, buses and motorcycles use roads."],2,"'Unlike' can introduce a noun or noun phrase to make a direct contrast."],
["Choose the best transition: 'Studying alone allows quiet concentration. ___, studying with friends offers discussion and support.'",["For example","Likewise","In the same way","On the other hand"],3,"The second sentence describes a different advantage, so a contrast transition works best."],
["Which supporting point is most relevant for comparing online shopping and in-store shopping?",["Many people enjoy watching films.","Online shopping saves travel time, while in-store shopping lets people examine items directly.","The internet was invented decades ago.","Shopping bags come in several colors."],1,"This compares the two shopping methods directly using practical aspects."],
["Which sentence includes an appropriately specific supporting detail?",["Both methods are nice.","Online study and classroom study are things.","For example, online students can join a lesson from home, while classroom students must travel to school.","It is very different, and that is all."],2,"A good supporting detail gives a concrete illustration of the difference being discussed."],
["Which sentence best concludes a paragraph comparing online and classroom learning?",["In conclusion, both methods support learning, but students may prefer different levels of flexibility and interaction.","Online learning takes place on the internet.","My next paragraph will be about food.","For instance, many apps have video calls."],0,"A concluding sentence summarizes the main comparison without introducing an unrelated idea."],
["Which pair of expressions is used for contrast, not similarity?",["Both / likewise","Similarly / also","In the same way / likewise","However / in contrast"],3,"Both 'however' and 'in contrast' introduce differences or opposing ideas."],
["A paragraph compares public and private schools. Which order is clearest?",["Introduce public schools, discuss football, conclude with private schools.","Introduce both schools, compare fees, compare class sizes, then summarize the comparison.","List similarities without identifying the schools, then switch to hospitals.","Start with a conclusion, introduce school fees, finish with a topic sentence."],1,"An organized comparison introduces the subjects, compares consistent points, and ends with a conclusion."]
],
[
["Which topic sentence clearly states an opinion?",["Many universities offer English courses.","There are several kinds of exercise.","University students should learn English because it improves academic and career opportunities.","English is spoken in many countries."],2,"It states a position ('should learn English') and previews reasons that can support it."],
["Which reason best supports the opinion 'Students should read books regularly'?",["Books can improve vocabulary and understanding.","Some students own blue notebooks.","Libraries have doors.","Reading is what readers do."],0,"Improving vocabulary and understanding is a relevant reason for regular reading."],
["Which example best supports 'Learning English can improve career opportunities'?",["For example, students sometimes eat lunch.","For example, English has letters.","For example, a classroom has chairs.","For example, a graduate who speaks English may qualify for work at an international company."],3,"This concrete example connects English ability to employment opportunities."],
["Which option is a supporting explanation, rather than simply repeating the opinion?",["Part-time jobs are good because they are good.","Part-time jobs can teach time management because students must balance shifts and coursework.","Students should work because students should work.","Part-time jobs are the best, obviously."],1,"A strong explanation shows how or why a reason supports the opinion."],
["Which transition best introduces a second reason?",["In conclusion","For instance","Another reason is that","On the other hand"],2,"'Another reason is that' signals an additional argument in support of the writer's position."],
["Which statement is a checkable fact, rather than a value judgment?",["There are 24 hours in a day.","Morning classes are terrible.","Everyone should study at night.","Morning classes are better than afternoon classes."],0,"The number of hours in a day is verifiable; the other statements express judgments or preferences."],
["Which supporting point does NOT belong in an opinion paragraph about the value of university education?",["It helps students gain specialized knowledge.","It develops critical thinking skills.","It can improve career prospects.","My favorite restaurant serves fried rice."],3,"The restaurant preference is unrelated to the value of university education."],
["Which is the best conclusion for an opinion paragraph arguing that books are important?",["First of all, books can teach new facts.","For these reasons, I believe regular reading helps people learn and grow.","For example, I read a chapter yesterday.","Books are printed in different sizes."],1,"A strong conclusion restates the opinion and summarizes its main idea rather than starting a new point."],
["Which outline follows the opinion paragraph structure best?",["Example, unrelated idea, opinion, no conclusion","Three reasons, no opinion, a question","Clear opinion, relevant reasons with explanations and examples, concluding sentence","Conclusion, opinion, unrelated information, reason"],2,"The reader needs a clear position first, followed by evidence and a concluding restatement."]
],
[
["Choose the best topic sentence for these details: 'It saves travel time. It offers flexible schedules. It provides access to digital resources.'",["Online learning offers several benefits to students.","Students sometimes play sports.","Some classrooms are large.","People use different transportation methods."],0,"All three supporting details describe advantages of online learning, so the topic sentence should introduce that main idea."],
["Which sentence should be removed? Topic: 'Regular exercise improves well-being.' A: It strengthens muscles. B: It reduces stress. C: My bag is green. D: It can improve sleep.",["A","B","D","C"],3,"The color of a bag is unrelated to the health benefits of exercise. Removing it improves unity."],
["Choose the best transition: 'The road was flooded. ___, the students arrived late.'",["For instance","As a result","Furthermore","Similarly"],1,"'As a result' connects a cause (the flood) to its effect (the late arrival)."],
["Which transition introduces a specific illustration?",["Therefore","Nevertheless","For example","Finally"],2,"'For example' introduces a supporting illustration of the preceding idea."],
["Put the sentences in logical order: A. Finally, submit the assignment. B. First, read the instructions. C. Next, write a draft. D. Then, check for errors.",["B, C, D, A","A, C, D, B","B, A, C, D","C, B, A, D"],0,"The process should happen in chronological order: read, draft, check, submit."],
["Which transition best links these sentences? 'Reading improves vocabulary. ___, it develops critical thinking.'",["However","Unlike","Therefore","Furthermore"],3,"'Furthermore' adds another benefit that supports the same main idea."],
["Which pattern organizes a paragraph from a broad claim to specific examples?",["Chronological order","General to specific","Problem and solution","Order of importance"],1,"General to specific moves from a broad main idea to details and examples that explain it."],
["Which sentence is the best conclusion for a paragraph about English helping communication, study and careers?",["For example, I listen to English music.","Another subject is mathematics.","Therefore, learning English supports students' academic and professional development.","First, English is useful for travel."],2,"It summarizes the three benefits and reinforces the paragraph's central idea without adding a new subject."],
["Read: 'Many students struggle to manage study time. One solution is to make a weekly schedule and set small goals.' Which organizational pattern is used?",["Problem and solution","Chronological order","Comparison and contrast","General to specific examples"],0,"The first sentence identifies a problem, and the second provides ways to solve it."]
]
];
challenge.forEach((items,i)=>chapters[i][2].push(...items));

chapters.push([
  "Problem and solution paragraphs",
  "🛠️",
  [
    [
      "What is the main purpose of a problem and solution paragraph?",
      [
        "Compare two people",
        "Identify an issue and suggest ways to address it",
        "Tell a fictional story",
        "Describe only a place"
      ],
      1,
      "It explains an issue and proposes one or more relevant solutions."
    ],
    [
      "In a problem and solution paragraph, what does a cause explain?",
      [
        "Why the problem happens",
        "What the final sentence says",
        "What the solution costs",
        "How the paragraph is formatted"
      ],
      0,
      "A cause is a reason why the problem occurs."
    ],
    [
      "Which is an effect of traffic congestion?",
      [
        "More people buying private cars",
        "Poor traffic management",
        "Longer travel times",
        "Encouraging carpooling"
      ],
      2,
      "Longer travel times are a consequence of the congestion, not a cause or solution."
    ],
    [
      "Which is a suitable solution to plastic pollution?",
      [
        "Using more single-use bags",
        "Throwing bottles into rivers",
        "Ignoring plastic waste",
        "Using reusable bags and bottles"
      ],
      3,
      "Reusable products reduce the amount of single-use plastic waste."
    ],
    [
      "Which order best organizes a problem and solution paragraph?",
      [
        "Solution → conclusion → problem → cause → effect",
        "Problem → cause → effect → solution → conclusion",
        "Effect → conclusion → solution → cause → problem",
        "Problem → conclusion → unrelated example → solution → cause"
      ],
      1,
      "Start with the problem, explain why it occurs and its consequences, propose solutions, then conclude."
    ],
    [
      "Which phrase introduces a problem?",
      [
        "As a result, …",
        "To solve this problem, …",
        "One major problem is …",
        "In conclusion, …"
      ],
      2,
      "'One major problem is' introduces the issue the paragraph will discuss."
    ],
    [
      "Choose the best transition: 'Many roads are congested. ___, people often arrive at work late.'",
      [
        "One possible solution is",
        "Because of",
        "For instance",
        "As a result"
      ],
      3,
      "'As a result' connects the congestion to its consequence: arriving late."
    ],
    [
      "Which phrase introduces a proposed solution?",
      [
        "One possible solution is …",
        "A serious concern is …",
        "One of the main reasons is …",
        "This leads to …"
      ],
      0,
      "'One possible solution is' clearly signals an action to address the issue."
    ],
    [
      "Which sentence correctly uses 'because' to explain a cause?",
      [
        "Students are late because heavy traffic.",
        "Students are late because the bus is delayed.",
        "Students are late because of the bus is delayed.",
        "Students are late because to delay."
      ],
      1,
      "Use because + subject + verb: 'the bus is delayed' is a clause."
    ],
    [
      "Which sentence uses 'due to' correctly?",
      [
        "Due to it rained heavily, the road flooded.",
        "Due to the road was wet, we stopped.",
        "Due to heavy rain, the road flooded.",
        "Due to raining it was heavy, we stopped."
      ],
      2,
      "'Due to' is followed by a noun or noun phrase, such as 'heavy rain'."
    ],
    [
      "Choose the correct first conditional sentence.",
      [
        "If people recycle more, they will reduce waste.",
        "If people will recycle more, they reduce waste.",
        "If people recycles more, they will reduced waste.",
        "If people recycled more, they will reducing waste."
      ],
      0,
      "The lesson's pattern is if + present simple, then will + base verb."
    ],
    [
      "Which sentence uses 'should' correctly to recommend a solution?",
      [
        "The city should improves public transport.",
        "The city should improving public transport.",
        "The city should to improve public transport.",
        "The city should improve public transport."
      ],
      3,
      "After 'should', use the base verb without 'to' or an -s ending."
    ],
    [
      "Complete the sentence: 'By ___ reusable bags, shoppers can reduce plastic waste.'",
      [
        "use",
        "using",
        "used",
        "to use"
      ],
      1,
      "The structure by + verb-ing explains how a result can be achieved."
    ],
    [
      "Read: 'Many students struggle with time management. Social media distractions cause them to lose study time. As a result, assignments are submitted late.' Which sentence would best continue this paragraph?",
      [
        "In conclusion, cars produce pollution.",
        "Students have different favorite colors.",
        "To address this issue, students can create a study schedule and turn off notifications.",
        "Another problem in cities is air pollution."
      ],
      2,
      "This solution directly responds to the stated cause of late assignments."
    ],
    [
      "Which conclusion best finishes a paragraph about plastic waste and recycling?",
      [
        "One cause of plastic pollution is single-use packaging.",
        "For example, bottles are made in different colors.",
        "Nowadays, many people face a new problem: traffic.",
        "In conclusion, reducing single-use plastics and improving recycling can help protect the environment."
      ],
      3,
      "A conclusion summarizes the relevant solutions and reinforces the paragraph's purpose."
    ]
  ]
]);

chapters.push([
  "Academic Source Integration and Referencing Skills",
  "📚",
  [
    [
      "Why should academic writers integrate credible sources?",
      [
        "To replace their own analysis",
        "To make claims without explaining them",
        "To support arguments with evidence",
        "To avoid writing a conclusion"
      ],
      2,
      "Research evidence makes claims more convincing and shows how they relate to existing knowledge."
    ],
    [
      "Which source is usually the strongest evidence for an academic argument about learning methods?",
      [
        "A peer-reviewed education journal article with clear methods",
        "An anonymous social media comment",
        "An advertisement with no supporting research",
        "A personal rumor"
      ],
      0,
      "A relevant peer-reviewed article with transparent research methods is generally more credible than unsupported opinions."
    ],
    [
      "What does direct quotation mean?",
      [
        "Removing all details from a source",
        "Changing the words of a source",
        "Giving only the title of a source",
        "Using the author's exact words"
      ],
      3,
      "A direct quotation preserves the exact wording and, for a short quote, uses quotation marks."
    ],
    [
      "What is the best definition of paraphrasing?",
      [
        "Using the same sentence with a few synonyms",
        "Restating the same meaning using your own wording and structure",
        "Copying a paragraph without credit",
        "Listing every source at the end"
      ],
      1,
      "Paraphrasing changes wording and sentence structure while preserving the meaning; the source must still be cited."
    ],
    [
      "What is summarizing?",
      [
        "Presenting the key ideas in a shorter form",
        "Repeating every supporting detail",
        "Copying an entire article",
        "Changing the author's conclusion"
      ],
      0,
      "A summary condenses the main points of a longer text into your own words and includes a citation."
    ],
    [
      "Which source-integration methods require a citation when using someone else's ideas?",
      [
        "Only direct quotations",
        "Only summaries and quotations",
        "Quotations, paraphrases and summaries",
        "Only paraphrases"
      ],
      2,
      "All three methods require acknowledgment because the ideas or words came from another source."
    ],
    [
      "Which APA 7 in-text citation is parenthetical?",
      [
        "Lee wrote this in 2024.",
        "Lee, (2024).",
        "(2024, Lee)",
        "(Lee, 2024)"
      ],
      3,
      "A parenthetical citation encloses the author's surname and publication year in parentheses, separated by a comma."
    ],
    [
      "Where does a reference list normally appear?",
      [
        "Before every paragraph",
        "At the end of the academic paper",
        "Only in the title",
        "Inside each quotation"
      ],
      1,
      "The reference list gives the information readers need to locate the sources cited in the text."
    ],
    [
      "Which sentence uses an APA 7 narrative citation?",
      [
        "Lee (2024) suggests that regular feedback supports learning.",
        "Regular feedback supports learning (Lee, 2024).",
        "(Lee, 2024) regular feedback supports learning.",
        "Lee says feedback supports learning (p. 9)."
      ],
      0,
      "In a narrative citation, the author's surname is part of the sentence and the year follows it in parentheses."
    ],
    [
      "Assume a short quotation comes from page 12 of a 2024 text by Lee. Which citation is correct?",
      [
        "“Feedback helps learners improve” (Lee, 2024).",
        "“Feedback helps learners improve” (2024, Lee, 12).",
        "“Feedback helps learners improve” (Lee, 2024, p. 12).",
        "Feedback helps learners improve (Lee, 2024, p. 12)."
      ],
      2,
      "For a short direct quote from a paginated source, use quotation marks and include surname, year and page number."
    ],
    [
      "Which is an acceptable paraphrase of the fictional source 'Quiet study spaces help students concentrate' (Lee, 2024)?",
      [
        "Quiet study spaces help students concentrate.",
        "Quiet learning spaces help students concentrate (Lee, 2024).",
        "Students always achieve perfect grades in quiet rooms (Lee, 2024).",
        "Students may find it easier to focus when they study in calm surroundings (Lee, 2024)."
      ],
      3,
      "The correct choice expresses the same idea with different structure and wording, and credits the source. It does not exaggerate the finding."
    ],
    [
      "Which action is an example of self-plagiarism?",
      [
        "Using a fresh argument with a cited source",
        "Submitting your previously graded essay again without required disclosure or permission",
        "Quoting a source with appropriate credit",
        "Writing an original paragraph"
      ],
      1,
      "Reusing previously submitted work without required disclosure or permission is self-plagiarism. Accidental missing citations can also be plagiarism."
    ],
    [
      "Which sequence best integrates evidence into an academic paragraph?",
      [
        "Reference list → conclusion → topic sentence → evidence",
        "Evidence → unrelated example → topic sentence",
        "Topic sentence → explanation → cited evidence → analysis → conclusion",
        "Topic sentence → quotation → unrelated conclusion"
      ],
      2,
      "Introduce the main idea, explain it, present credible evidence, analyze what it shows, and connect the paragraph back to the main claim."
    ],
    [
      "After citing a study about flexible learning, which sentence provides analysis rather than another citation or an unrelated detail?",
      [
        "This suggests that flexible access may help students who cannot attend every class.",
        "The article was published in 2024.",
        "However, my favorite subject is art.",
        "According to Lee (2024), flexible learning is possible."
      ],
      0,
      "Analysis interprets the evidence and explains its significance for the argument rather than merely repeating it."
    ],
    [
      "Which is the best APA 7 reference-list entry for a fictional book by Maya Lee, published in 2024 by Cedar Press, titled Learning with feedback? (Ignore italic styling.)",
      [
        "Learning with Feedback, Maya Lee, 2024.",
        "Lee, Maya. Learning with feedback. 2024.",
        "(Lee, 2024, Cedar Press)",
        "Lee, M. (2024). Learning with feedback. Cedar Press."
      ],
      3,
      "For a book, the APA reference includes surname and initials, year, title in sentence case (italicized in a formatted reference), and publisher."
    ]
  ]
]);
