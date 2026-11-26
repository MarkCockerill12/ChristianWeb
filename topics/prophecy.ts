import type { Topic } from './types'

export const prophecy: Topic = {
  id: "prophecy",
  title: "Biblical Prophecies: Did the Old Testament Really Predict the Future?",
  description: `Old Testament prophecies and their fulfilment in Jesus and history, with the strength of each case and the objections to it.`,
  icon: "Scroll",
  color: "purple",
  tags: ["Prophecy", "Scripture"],
  verses: [
    { reference: "Genesis 3:15", text: "And I will put enmity between you and the woman, and between your offspring and hers; he will crush your head, and you will strike his heel." },
    { reference: "Isaiah 7:14", text: "Therefore the Lord himself will give you a sign: The virgin will conceive and give birth to a son, and will call him Immanuel." },
    { reference: "Micah 5:2", text: "But you, Bethlehem Ephrathah, though you are small among the clans of Judah, out of you will come for me one who will be ruler over Israel, whose origins are from of old, from ancient times." },
    { reference: "Isaiah 53:5", text: "But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed." },
    { reference: "Psalm 22:16-18", text: "Dogs surround me, a pack of villains encircles me; they pierce my hands and my feet. All my bones are on display; people stare and gloat over me. They divide my clothes among them and cast lots for my garment." },
    { reference: "Zechariah 9:9", text: "Rejoice greatly, Daughter Zion! Shout, Daughter Jerusalem! See, your king comes to you, righteous and victorious, lowly and riding on a donkey, on a colt, the foal of a donkey." },
    { reference: "Daniel 9:26", text: "After the sixty-two 'sevens,' the Anointed One will be put to death and will have nothing. The people of the ruler who will come will destroy the city and the sanctuary." }
  ],
  tldr: `Christians read the Old Testament as foretelling the Messiah and the fate of nations centuries in advance. The cases differ in strength: some are direct and datable, such as the birthplace in Micah 5:2 and the suffering servant of Isaiah 53; some are patterns the New Testament reads as pointing to Jesus; and some depend on disputed dates, as with Daniel. Taken one by one, the strongest are hard to explain away, and the weaker ones are marked as weaker.`,
  subtopics: [
    {
      id: "how-many-and-the-odds",
      title: "How Many Prophecies, and the Probability Argument",
      tags: ["Method"],
      content: `
The numbers quoted in popular apologetics need attribution rather than repetition. The fullest catalogue is J. Barton Payne's *Encyclopedia of Biblical Prophecy* (1973), which identifies 1,817 predictive entries across 8,352 verses, around 27 per cent of the Bible. Counts of messianic prophecies in particular range from a few dozen to over 350, and the range exists because the counting is an interpretive act: figures at the high end include typological readings, where a person or event patterns Christ without predicting him, alongside direct predictions[^1][^2][^3].

That distinction matters for the argument. A passage read as a type is doing real theological work, and it is not the same kind of evidence as a dated, falsifiable prediction[^4][^5].

**The probability argument, and what it assumes.**

Peter Stoner, who taught mathematics and astronomy at Pasadena City College, calculated in *Science Speaks* that the chance of one man fulfilling eight specific messianic prophecies was about 1 in 10 to the seventeenth power, and illustrated it with silver dollars covering Texas two feet deep[^6].

The argument is widely quoted and its limits are rarely quoted with it.

*   **The probabilities are estimates, not measurements.** Stoner assigned each figure by judgement, and different judgements give wildly different totals. Nothing in the arithmetic is more reliable than the numbers fed into it[^7].
*   **It assumes the events are independent, and they are not.** Multiplying probabilities together is valid only for independent events. Being born in Bethlehem and being of David's line are linked, not separate draws, and several of the eight cluster around a single sequence of events in one week[^8].
*   **The endorsement is usually overstated.** The claim that the American Scientific Affiliation certified the calculation as sound comes from a foreword by H. Harold Hartzler stating that the manuscript had been carefully reviewed by members of a committee. That is not the same as a scientific body vouching for the probability figures, and it should not be cited as though it were[^9].
*   **Stoner's own family is cautious about it.** His grandson has said the book is now more likely to be valued for its historical significance than as an apologetic tool[^10].

**What survives.** The cumulative case does not need the arithmetic. Its strength lies in specific predictions whose fulfilment lay outside the control of Jesus or his followers: the birthplace, the timing relative to the standing Second Temple, the manner of execution described centuries before crucifixion was practised by Rome, and the burial with the rich. The honest form of the argument is that this pattern is striking and calls for explanation, not that a calculated figure has ruled out coincidence.

**The objections worth answering.** The Gospel writers knew the Hebrew Scriptures intimately, so a critic can argue that narrative was shaped to match texts rather than texts predicting narrative. Some citations in the New Testament apply a passage in a sense its original context does not carry. And the dating of Daniel is disputed, which bears on the prophecies drawn from it. Each individual case below is stronger or weaker on its own merits, and they are set out that way rather than as a single undifferentiated total.

`,
    },
    {
      id: "written-after",
      title: "Were the Prophecies Written After the Events?",
      tags: ["Method"],
      content: `
The obvious objection to any fulfilled prophecy is that it was written, or edited, after the event it predicts. For the prophecies about the Messiah, the manuscripts settle the question of date[^11][^12][^13].

*   **The Great Isaiah Scroll.** Found in Cave 1 at Qumran in 1947, it contains all 66 chapters of Isaiah, including the Suffering Servant passage of Isaiah 52:13 to 53:12. Palaeography and radiocarbon dating place it in the second century BC, more than a century before Jesus was born[^12][^13].
*   **The rest of the Dead Sea Scrolls.** Every book of the Hebrew Bible except Esther is represented at Qumran, including dozens of manuscripts of the Psalms, most of them copied before the time of Jesus[^11][^13].
*   **The Septuagint.** The Greek translation of the Hebrew Scriptures was begun in Alexandria in the third century BC, and the prologue to Sirach, written around 132 BC, refers to the Law, the Prophets and the other books as already translated[^14][^11][^15].

The texts quoted as prophecies of Jesus, including Isaiah 53, Psalm 22, Micah 5:2 and Zechariah 9:9, therefore existed in writing well before his life and could not have been composed to fit it. The question of whether Psalm 22:16 reads "pierced" is a separate matter of wording, set out in its own section[^12][^11][^13].

**What the scrolls do not settle.** A sceptic can still argue that the Gospel writers shaped their accounts to match the older texts, which is a question about the Gospels rather than the prophecies, and some fulfilments, such as the place of birth, lay outside anyone's control[^16][^11].

**Daniel.** Most critical scholars date the Book of Daniel to about 165 BC, during the persecution under Antiochus IV, because its account of the Greek kingdoms is detailed up to that point. Eight copies of Daniel were found at Qumran, the oldest from about 125 BC, which shows the book was already treated as scripture soon after that date. Conservative scholars defend a sixth-century date, and argue that Daniel's predictions about Rome and the timing of the seventy weeks reach past 165 BC whichever date is accepted[^17][^11][^18].

**See also:** [Daniel's 70 Weeks (Prophecy)](/categories/prophecy#section-daniel-timing) and [Manuscript Evidence (Archaeology)](/categories/archaeological#section-manuscripts).
`
    },
    {
      id: "jewish-objections",
      title: "Jewish Objections to Jesus as Messiah",
      tags: ["Abrahamic"],
      content: `
These objections come from people who know the Hebrew Scriptures well, and they deserve serious answers. All the earliest Christians were Jews, and Paul spoke of his "great sorrow" that most of his people did not believe (Romans 9:1-5), which is a better attitude than triumph. The long Christian record of persecuting Jews is also part of why the gospel is so often heard as a threat, and it is set out in [the Church's own record](/categories/christianity-and-the-world#section-the-churchs-record).

**"He did not do what the Messiah must do."** Maimonides, the great medieval Jewish authority, says that the Messiah "will build the Temple and gather the dispersed of Israel", and that a claimant who fails is not the Messiah. He names "Jesus of Nazareth who aspired to be the Mashiach and was executed by the court"[^19][^20]. Jewish teaching expects universal peace and the return of the exiles (Isaiah 2:4; 11:6-12)[^21]. None of this happened in the first century. Christians reply with two comings: the Messiah would first be "cut off" (יִכָּרֵת, *yikkaret*) before the city and sanctuary were destroyed (Daniel 9:26), and would later reign. Scripture itself holds pictures in tension, as the Talmud recognises when it asks whether the Messiah will come "with the clouds of heaven" (Daniel 7:13) or lowly on a donkey (Zechariah 9:9), and answers that it depends on Israel's merit[^22]. Jewish critics answer that a second coming is an explanation devised after the failure of the first.

**"Isaiah 53 is about Israel."** Rashi, the leading medieval commentator, says that the prophet "mentions all Israel as one man"[^23], and Isaiah 49:3 does call the servant Israel. This became the majority Jewish reading from the medieval period. Christians reply that the servant in 49:5-6 restores Israel, so he cannot simply be Israel, that he suffers "for the transgression of my people" (Isaiah 53:8), and that he is innocent (53:9). Earlier Jewish readers also saw an individual here. The Targum reads, "my servant the Messiah shall prosper" (52:13)[^24][^25], and the Talmud applies "our illnesses he did bear" to the Messiah[^26], although the Targum goes on to turn the suffering of the passage away from him.

**"God is one, and God is not a man."** "God is not human" (Numbers 23:19), and the Shema says that the LORD is אֶחָד (*echad*, "one", Deuteronomy 6:4)[^27][^28]. Worshipping a man looks like idolatry. Christians reply that *echad* can describe a compound unity, as with "one flesh" (Genesis 2:24), that the stricter word for "only" is יָחִיד (*yachid*)[^29], and that the prophets speak of a child called "Mighty God" (Isaiah 9:6). Jewish readers answer that *echad* in the Shema simply means one, and the [Trinity topic](/categories/trinity) sets out the Christian case.

**"A virgin birth rules him out."** The Messiah must descend from David through his father, and if Jesus had no human father he has no such line[^28][^30]. Matthew's genealogy also runs through Jeconiah, whose descendants were cursed from the throne (Jeremiah 22:30). Christians reply that legal descent passed through Joseph by adoption, that Luke traces another line through David's son Nathan, and that Haggai 2:23 may reverse the curse on Jeconiah's grandson. The two genealogies are discussed among the [supposed contradictions](/categories/contradictions#section-genealogies).

**"The proof texts are mistranslated."** The most famous cases are עַלְמָה (*almah*, "young woman") in Isaiah 7:14 and כָּאֲרִי (*ka'ari*, "like a lion") in Psalm 22:16, and both are real disputes. [Virgin Birth Prophecy](/categories/prophecy#section-virgin-birth) and the [translations topic](/categories/bible-translations#section-famous-differences) give the Hebrew and the arguments on each side.

**"The Law is forever."** Moses warns against any prophet who leads Israel away (Deuteronomy 13:1-5) and against adding to or taking from the commandments (Deuteronomy 4:2). Christians reply that Jeremiah himself foretold "a new covenant... not like the covenant I made with their ancestors" (Jeremiah 31:31-32), and that Jesus came to fulfil the Law and not to abolish it (Matthew 5:17).

**"God forbids human sacrifice, and no one can die for another."** God condemns human sacrifice (Deuteronomy 12:31), and "the one who sins is the one who will die" (Ezekiel 18:20). Rabbinic Judaism holds that repentance, prayer and good deeds atone. Christians reply that Isaiah 53:10 itself calls the servant's life an אָשָׁם (*asham*, "guilt offering")[^31][^32], and that Jesus was no unwilling victim but gave his own life.

The modern scholar Michael L. Brown, himself a Jewish believer in Jesus, has answered these objections at length in the five volumes of *Answering Jewish Objections to Jesus*[^33]. Jewish scholars have replied in turn, and the *Jewish Encyclopedia* gives the traditional Jewish account of Jesus[^20]. The disagreement is ancient and serious, and it is held by people on both sides who love the same Scriptures.
`
    },
    {
      id: "born-woman",
      title: "Born of a Woman",
      tags: ["Messianic", "Birth"],
      content: `The Prophecy: In the Genesis account, immediately following the fall of mankind in the Garden of Eden, God delivered the very first messianic prophecy in human history. After Adam and Eve sinned by eating the forbidden fruit, God confronted the serpent (Satan) with a declaration of divine judgment and redemption. In [Genesis 3:15](https://www.biblegateway.com/passage/?search=Genesis+3%3A15&version=NIV), God pronounced: "And I will put enmity between you and the woman, and between your offspring and hers; he will crush your head, and you will strike his heel." This passage, known as the Protoevangelium (first gospel), contains several remarkable elements. The offspring is called the woman's "seed" (*zera* (זֶרַע, seed)). The same expression is used elsewhere of Hagar's and Rebekah's descendants, so it does not by itself prove a virgin birth, but Christian interpreters from Irenaeus onward have seen significance in the promise being framed around the woman. This hinted at a supernatural conception[^34]. The prophecy describes a cosmic conflict between Satan's offspring and the woman's seed, culminating in the decisive victory of the promised deliverer who would "crush" (Hebrew "shuf" (שׁוּף, crush)) Satan's head, which was a mortal blow, while only suffering a heel strike[^35]. This established the foundation for all subsequent messianic prophecies, introducing themes of supernatural birth, suffering, victory over evil, and ultimate redemption.

The Fulfilment: Jesus Christ fulfilled this ancient promise through His virgin birth, earthly ministry, sacrificial death, and resurrection. In [Galatians 4:4](https://www.biblegateway.com/passage/?search=Galatians+4%3A4&version=NIV), Paul emphasizes that "God sent his Son, born of a woman," highlighting the prophetic significance of the virgin birth as the fulfilment of the "woman's seed"[^36][^37][^38]. Jesus engaged in direct spiritual warfare with Satan throughout His ministry, demonstrated most clearly during His temptation in the wilderness where He resisted every satanic attack with Scripture ([Matthew 4:1-11](https://www.biblegateway.com/passage/?search=Matthew+4%3A1-11&version=NIV))[^39]. The prophecy found its ultimate fulfilment at the cross, where Jesus suffered the "heel strike", His physical death, but delivered the mortal blow to Satan's power. Through His death, Jesus destroyed "him who holds the power of death, that is, the devil" ([Hebrews 2:14](https://www.biblegateway.com/passage/?search=Hebrews+2%3A14&version=NIV)). This first promise of Scripture was fulfilled, establishing Jesus as the promised seed of the woman who would crush the serpent's head and provide redemption for fallen humanity[^40][^41].`
    },
    {
      id: "virgin-birth",
      title: "Virgin Birth Prophecy",
      tags: ["Messianic", "Birth"],
      content: `The Prophecy: Isaiah gave this sign around 735 BC, during the Syro-Ephraimite crisis, when Ahaz of Judah faced an alliance between Israel and Syria. In [Isaiah 7:14](https://www.biblegateway.com/passage/?search=Isaiah+7%3A14&version=NIV) the prophet says: "Therefore the Lord himself will give you a sign: The virgin will conceive and give birth to a son, and will call him Immanuel." The name Immanuel means "God with us".

**The lexical question.** The Hebrew word is *almah* (עַלְמָה, young woman), a young woman of marriageable age. Critics point out that the unambiguous Hebrew word for virgin is *betulah* (בְּתוּלָה, virgin), and they are right that *almah* does not by itself assert virginity. The reply is that *almah* is never used in the Hebrew Bible of a married woman, and that in that social setting an unmarried woman of marriageable age would ordinarily be presumed a virgin, which makes the Septuagint's choice of *parthenos* (παρθένος, virgin), the Greek word that does mean virgin, a defensible rendering rather than a mistranslation. Matthew, writing in Greek two centuries after the Septuagint, quotes that Greek text[^42][^43].

**The near-term horizon.** Isaiah 7:15-17 ties the sign to Ahaz's own crisis: before the child is old enough to tell right from wrong, the two kings threatening Judah will be finished. That happened within a few years. The next chapter records the birth of Isaiah's own son Maher-shalal-hash-baz with a similar time marker attached to it. The sign therefore meant something to Ahaz in the eighth century BC, and an account of the passage that moves straight to Bethlehem has left out the reason it was given[^44].

The Fulfilment: [Matthew 1:18-25](https://www.biblegateway.com/passage/?search=Matthew+1%3A18-25&version=NIV) records that Mary, betrothed to Joseph, was found to be pregnant through the Holy Spirit before they had marital relations. When Joseph considered divorcing her quietly, an angel told him: "Do not be afraid to take Mary home as your wife, because what is conceived in her is from the Holy Spirit." Matthew connects this directly to Isaiah, stating that "All this took place to fulfill what the Lord had said through the prophet."

How the two horizons fit together is an interpretive question, and three answers are held by people who accept the text as Scripture. One is a single messianic reference, with verses 15 to 17 marking time by reference to any young child rather than to the Immanuel child. One is dual or typological fulfilment, an eighth-century birth patterning the greater one. Critical scholars allow only the eighth-century sign and read Matthew as applying the text christologically in the manner of his own period. What should not be overstated is the evidential weight: the virgin birth does not rest on Isaiah 7:14 alone, since Matthew and Luke narrate it independently, and Matthew's claim is that the text finds its full sense in Christ rather than that Isaiah's first hearers would have heard it that way[^45][^46].

**See also:** [Famous Differences: Isaiah 7:14, Psalm 22:16, Deuteronomy 22:28 and John 1:18 (Bible Translations)](/categories/bible-translations#section-famous-differences), [Jewish Objections to Jesus as Messiah](/categories/prophecy#section-jewish-objections).
`
    },
    {
      id: "bethlehem-birth",
      title: "Born in Bethlehem",
      tags: ["Messianic", "Birth"],
      content: `The Prophecy: Around 700 BC, during a time when the Assyrian Empire threatened both Israel and Judah, the prophet Micah delivered a remarkable prophecy about the Messiah's birthplace. In [Micah 5:2](https://www.biblegateway.com/passage/?search=Micah+5%3A2&version=NIV), God declared: "But you, Bethlehem Ephrathah, though you are small among the clans of Judah, out of you will come for me one who will be ruler over Israel, whose origins are from of old, from ancient times." This prophecy was extraordinary because Bethlehem was an insignificant village, overshadowed by nearby Jerusalem and other major cities[^47]. The specification of 'Bethlehem Ephrathah' distinguished it from another Bethlehem in Zebulun ([Joshua 19:15](https://www.biblegateway.com/passage/?search=Joshua+19%3A15&version=NIV))[^48][^16]. The phrase 'whose origins are from of old, from ancient times' hints at the eternal nature of this ruler, connecting to the promised Davidic lineage since David was born in Bethlehem[^49][^16]. The Hebrew is *umotsa'otav miqqedem mimei olam* (וּמוֹצָאֹתָיו מִקֶּדֶם מִימֵי עוֹלָם, his goings out are from of old, from days of *olam*). *Olam* (עוֹלָם) can mean "everlasting" or simply "ancient", so the words allow either an eternal origin or a descent reaching back to David's ancient line[^50][^51].

The Fulfilment: Seven hundred years later, this prophecy was fulfilled through a remarkable combination of divine sovereignty and human circumstances. [Luke 2:1-7](https://www.biblegateway.com/passage/?search=Luke+2%3A1-7&version=NIV) records that Caesar Augustus issued a decree requiring all people to return to their ancestral cities for a census[^52][^53]. Joseph, being of Davidic lineage, traveled from Nazareth in Galilee to Bethlehem in Judea with his pregnant wife Mary. While they were there, Mary gave birth to Jesus in Bethlehem, as Micah had prophesied. The timing was orchestrated by God, using Roman imperial policy to ensure the Messiah's birth occurred in the prophesied location. When the wise men later sought Jesus, they went directly to Bethlehem based on this prophecy ([Matthew 2:1-6](https://www.biblegateway.com/passage/?search=Matthew+2%3A1-6&version=NIV)), and the chief priests and scribes immediately knew to quote Micah's prophecy when asked where the Christ was to be born.

**See also:** [The Star of Bethlehem (NASA and the Bible)](/categories/nasa#section-star-bethlehem).
`
    },
    {
      id: "lineage-david",
      title: "Lineage of King David",
      tags: ["Messianic", "Birth"],
      content: `The Prophecy: Around 1000 BC, when King David desired to build a temple for God, the Lord gave him an extraordinary covenant through the prophet Nathan. In [2 Samuel 7:12-16](https://www.biblegateway.com/passage/?search=2+Samuel+7%3A12-16&version=NIV), God promised David: "When your days are over and you rest with your ancestors, I will raise up your offspring to succeed you, your own flesh and blood, and I will establish his kingdom. He is the one who will build a house for my Name, and I will establish the throne of his kingdom forever... Your house and your kingdom will endure forever before me; your throne will be established forever." This Davidic Covenant promised an eternal kingdom through David's lineage[^54][^55]. Later, [Isaiah 11:1](https://www.biblegateway.com/passage/?search=Isaiah+11%3A1&version=NIV) added: "A shoot will come up from the stump of Jesse; from his roots a Branch will bear fruit," referring to David's father Jesse and indicating that even if the Davidic dynasty appeared to be cut down like a tree, it would sprout again. [Jeremiah 23:5](https://www.biblegateway.com/passage/?search=Jeremiah+23%3A5&version=NIV) further clarified: "The days are coming,' declares the Lord, 'when I will raise up for David a righteous Branch, a King who will reign wisely.'

The Fulfilment: A thousand years later, the New Testament carefully documents Jesus' fulfilment of this crucial requirement. Both [Matthew 1:1-17](https://www.biblegateway.com/passage/?search=Matthew+1%3A1-17&version=NIV) and [Luke 3:23-38](https://www.biblegateway.com/passage/?search=Luke+3%3A23-38&version=NIV) provide detailed genealogies tracing Jesus' lineage to David, but through different lines. Matthew traces the legal/royal line through Joseph (Jesus' legal father), showing His right to David's throne, while Luke's list may trace Mary's line or another line through Joseph; the proposed explanations are discussed among the [supposed contradictions](/categories/contradictions). Paul also states that Jesus was descended from David "according to the flesh" (Romans 1:3), and Luke has Gabriel promise Mary that her son will receive David's throne[^55]. The angel Gabriel confirmed this lineage to Mary, saying God would give Jesus 'the throne of his father David' ([Luke 1:32](https://www.biblegateway.com/passage/?search=Luke+1%3A32&version=NIV)). Throughout the Gospels, Jesus is repeatedly called 'Son of David' by those seeking healing, demonstrating public recognition of His Davidic lineage[^56].

**See also:** [Matthew 1 vs Luke 3 - two different genealogies of Jesus (Contradictions)](/categories/contradictions#section-genealogies).
`
    },
    {
      id: "mighty-god-child",
      title: "A Child Called Mighty God",
      tags: ["Messianic", "Birth"],
      content: `
The Prophecy: Around 735 BC, as Assyria threatened the northern kingdom, Isaiah promised that the darkened land of Zebulun and Naphtali, "Galilee of the nations", would see a great light (Isaiah 9:1-2). He goes on: "For to us a child is born, to us a son is given, and the government will be on his shoulders. And he will be called Wonderful Counsellor, Mighty God, Everlasting Father, Prince of Peace. Of the greatness of his government and peace there will be no end. He will reign on David's throne and over his kingdom" (Isaiah 9:6-7)[^57][^58].

The four titles in Hebrew are *pele yoetz* (פֶּלֶא יוֹעֵץ, wonder of a counsellor), *el gibbor* (אֵל גִּבּוֹר, mighty God), *avi-ad* (אֲבִיעַד, father of eternity) and *sar shalom* (שַׂר־שָׁלוֹם, prince of peace). In the very next chapter, *el gibbor* is used of God himself: "A remnant will return, a remnant of Jacob will return to the Mighty God" (Isaiah 10:21)[^58][^59][^60].

The Fulfilment: Matthew quotes Isaiah 9:1-2 when Jesus begins his ministry in Galilee (Matthew 4:13-16), and the angel's promise to Mary that her son will receive "the throne of his father David" and that "his kingdom will never end" (Luke 1:32-33) echoes Isaiah 9:7[^61][^62].

**The Jewish readings.** The Aramaic Targum of Isaiah reads the verse of the Messiah, "in whose days peace will increase upon us"[^63][^57]. Rashi and later Jewish commentators read it of King Hezekiah, and the Talmud records the tradition that God wished to make Hezekiah the Messiah[^64][^65]. Modern Jewish translations also read the titles as a single sentence-name describing God rather than the child, as in "the Mighty God, the Everlasting Father, the Ruler of peace, is planning grace", in the way that Hebrew names such as Elijah ("my God is the Lord") make a statement about God[^64][^57].

Christians answer that Hezekiah's government did not grow without end and that his kingdom fell within a little over a century, while the passage promises a reign "from that time on and for ever". The Targum's own reading points to the Messiah rather than to a king of Isaiah's day[^57][^63].

**See also:** [Ministry in Galilee (Prophecy)](/categories/prophecy#section-ministry-galilee) and [Where the New Testament Calls Jesus God (Jesus' Claims)](/categories/jesus#section-called-god).
`
    },
    {
      id: "flight-egypt",
      title: "Flight to Egypt",
      tags: ["Messianic", "Birth"],
      content: `The Prophecy: Around 750 BC, during the declining years of the northern kingdom of Israel, the prophet Hosea delivered God's message of both judgment and love. In [Hosea 11:1](https://www.biblegateway.com/passage/?search=Hosea+11%3A1&version=NIV), God reflected on Israel's past: "When Israel was a child, I loved him, and out of Egypt I called my son." Historically, this referred to the Exodus when God delivered Israel from Egyptian bondage ([Exodus 4:22-23](https://www.biblegateway.com/passage/?search=Exodus+4%3A22-23&version=NIV)). However, this passage carried deeper prophetic significance about the Messiah who would recapitulate Israel's experiences and succeed where it failed. Israel as a nation had failed to live up to their calling as God's son, but the coming Messiah would succeed where Israel had failed[^66].

The Fulfilment: This prophecy found its fulfilment in the early childhood of Jesus Christ through a series of dramatic events orchestrated by God's providence. [Matthew 2:13-15](https://www.biblegateway.com/passage/?search=Matthew+2%3A13-15&version=NIV) records that after the wise men departed, an angel of the Lord appeared to Joseph in a dream and warned: "Get up, take the child and his mother and escape to Egypt. Stay there until I tell you, for Herod is going to search for the child to kill him." Joseph immediately obeyed, taking Mary and Jesus to Egypt under cover of darkness. They remained there until Herod's death, after which an angel again appeared to Joseph, saying "Get up, take the child and his mother and go to the land of Israel..." Matthew explicitly connects this return to Hosea's prophecy: "So was fulfilled what the Lord had said through the prophet: 'Out of Egypt I called my son.'" Jesus, as the true and faithful Son of God, fulfilled what Israel as a nation had been called to be.`
    },
    {
      id: "massacre-innocents",
      title: "Massacre of Innocents",
      tags: ["Messianic", "Birth"],
      content: `The Prophecy: Around the time of Jerusalem's destruction by Babylon in 587 BC, the prophet Jeremiah delivered a haunting prophecy about future sorrow in the land. In [Jeremiah 31:15](https://www.biblegateway.com/passage/?search=Jeremiah+31%3A15&version=NIV), God declared: "This is what the Lord says: 'A voice is heard in Ramah, mourning and great weeping, Rachel weeping for her children and refusing to be comforted, because they are no more.'" This prophecy initially referred to the Babylonian exile, with Ramah being a staging area where Jewish captives were gathered ([Jeremiah 40:1](https://www.biblegateway.com/passage/?search=Jeremiah+40%3A1&version=NIV))[^67]. Rachel, the beloved wife of Jacob, was buried near Bethlehem ([Genesis 35:19-20](https://www.biblegateway.com/passage/?search=Genesis+35%3A19-20&version=NIV)). She symbolically represents the mothers of Israel weeping for their children. However, this prophecy had a deeper, future fulfilment that would be even more tragic and specific to the Bethlehem region[^68].

The Fulfilment: This prophecy was fulfilled in a horrific way shortly after Jesus' birth, through the paranoid cruelty of King Herod the Great. [Matthew 2:16-18](https://www.biblegateway.com/passage/?search=Matthew+2%3A16-18&version=NIV) records that when Herod realized the wise men had deceived him, "he was furious, and he gave orders to kill all the boys in Bethlehem and its vicinity who were two years old and under..." The massacre was calculated based on when the star had appeared, ensuring no potential rival would escape. The historian Josephus documents Herod's increasing paranoia and brutality in his final years, including the murder of his own sons. Josephus does not mention the killing at Bethlehem, which would have involved a small number of infants in a village of perhaps a few hundred people, the kind of event his account of Herod's many atrocities could easily omit[^69][^70]. Matthew explicitly connects this tragedy to Jeremiah's prophecy: "Then what was said through the prophet Jeremiah was fulfilled..." The mothers of Bethlehem wept inconsolably for their murdered infants, fulfilling Jeremiah's prophecy, demonstrating God's foreknowledge even of the evil acts that would surround the Messiah's birth[^71][^72].`
    },
    {
      id: "forerunner-messenger",
      title: "Preceded by a Messenger",
      tags: ["Messianic", "Ministry"],
      content: `The Prophecy: The Old Testament provided multiple prophecies about a forerunner who would prepare the way for the Messiah's coming. Around 740 BC, Isaiah prophesied in [Isaiah 40:3](https://www.biblegateway.com/passage/?search=Isaiah+40%3A3&version=NIV): "A voice of one calling: 'In the wilderness prepare the way for the Lord; make straight in the desert a highway for our God.'" Three centuries later, around 430 BC, Malachi provided additional details in [Malachi 3:1](https://www.biblegateway.com/passage/?search=Malachi+3%3A1&version=NIV): "I will send my messenger, who will prepare the way before me. Then suddenly the Lord you are seeking will come to his temple..."[^73] Malachi also promised that God would send "the prophet Elijah" before the day of the Lord ([Malachi 4:5-6](https://www.biblegateway.com/passage/?search=Malachi+4%3A5-6&version=NIV)).

The Fulfilment: These prophecies found their fulfilment in John the Baptist, whose ministry matched what was prophesied. [Luke 1:13-17](https://www.biblegateway.com/passage/?search=Luke+1%3A13-17&version=NIV) records the angel Gabriel's announcement to Zacharias that his son would be the prophesied forerunner: "He will go on before the Lord, in the spirit and power of Elijah... to make ready a people prepared for the Lord." When John began his ministry, [Matthew 3:1-3](https://www.biblegateway.com/passage/?search=Matthew+3%3A1-3&version=NIV) explicitly identifies him as the fulfilment of Isaiah's prophecy: "This is he who was spoken of through the prophet Isaiah: 'A voice of one calling in the wilderness...'"[^74]. John's ascetic lifestyle in the wilderness resembled Elijah's[^75]. Jesus confirmed that John was indeed the Elijah who was to come ([Matthew 11:13-14](https://www.biblegateway.com/passage/?search=Matthew+11%3A13-14&version=NIV)).`
    },
    {
      id: "ministry-galilee",
      title: "Ministry in Galilee",
      tags: ["Messianic", "Ministry"],
      content: `The Prophecy: Around 740 BC, during the dark days when Assyria threatened the northern territories of Israel, Isaiah delivered a prophecy of future hope for the most afflicted regions. In [Isaiah 9:1-2](https://www.biblegateway.com/passage/?search=Isaiah+9%3A1-2&version=NIV), God declared: "...In the past he humbled the land of Zebulun and the land of Naphtali, but in the future he will honor Galilee of the Gentiles... The people walking in darkness have seen a great light..." This prophecy was significant because Zebulun and Naphtali were the first regions conquered by the Assyrians around 734 BC ([2 Kings 15:29](https://www.biblegateway.com/passage/?search=2+Kings+15%3A29&version=NIV)). The designation 'Galilee of the Gentiles' indicated this region's mixed population and distance from Jerusalem's temple, making it seem an unlikely place for the Messiah's ministry to begin[^76].

The Fulfilment: Seven centuries later, this prophecy found fulfilment when Jesus began His public ministry in the region Isaiah had specified. [Matthew 4:12-16](https://www.biblegateway.com/passage/?search=Matthew+4%3A12-16&version=NIV) records that after hearing of John the Baptist's imprisonment, "Jesus returned to Galilee. Leaving Nazareth, he went and lived in Capernaum... to fulfill what was said through the prophet Isaiah." Matthew explicitly quotes Isaiah's prophecy and declares it fulfilled: "...Galilee of the Gentiles, the people living in darkness have seen a great light..." Jesus established His ministry headquarters in Capernaum, and from there He traveled throughout Galilee, teaching in synagogues, preaching the gospel of the kingdom, and healing every disease and sickness ([Matthew 4:23](https://www.biblegateway.com/passage/?search=Matthew+4%3A23&version=NIV)). The 'great light' that Isaiah prophesied was Jesus Himself, who declared 'I am the light of the world' ([John 8:12](https://www.biblegateway.com/passage/?search=John+8%3A12&version=NIV)).`
    },
    {
      id: "teaching-parables",
      title: "Teaching in Parables",
      tags: ["Messianic", "Ministry"],
      content: `The Prophecy: Psalm 78, a historical meditation on Israel's past attributed in its heading to Asaph, one of David's chief musicians (c. 1000 BC), is read by Matthew as pointing to the Messiah's teaching method. In [Psalm 78:2](https://www.biblegateway.com/passage/?search=Psalm+78%3A2&version=NIV), the psalmist declared: "I will open my mouth with a parable; I will utter hidden things, things from of old." The Hebrew word 'mashal' (parable) indicates the use of earthly comparisons to convey heavenly truths[^77][^78]. Matthew reads the verse as pointing to Jesus' teaching in parables, a method that would simultaneously reveal truth to receptive hearts while concealing it from those who reject God's word[^79]. The phrase "hidden things, things from of old" suggests these teachings would unveil eternal truths about God's kingdom.

The Fulfilment: A millennium later, Jesus fulfilled this prophecy through His distinctive parabolic teaching ministry. [Matthew 13:34-35](https://www.biblegateway.com/passage/?search=Matthew+13%3A34-35&version=NIV) records: "Jesus spoke all these things to the crowd in parables; he did not say anything to them without using a parable. So was fulfilled what was spoken through the prophet: 'I will open my mouth in parables, I will utter things hidden since the creation of the world.'" Jesus consistently taught through parables, stories about seeds and soil, nets and fish, treasures and pearls. When His disciples asked why He spoke in parables, Jesus explained that it was to fulfill prophecy and to reveal truths "to those who have ears to hear"[^80][^81][^82][^83]. Parables (*meshalim* (מְשָׁלִים, parables)) were used by other Jewish teachers, but no teacher of the period is recorded as making them so central to his teaching.`
    },
    {
      id: "healing-ministry",
      title: "Healing the Broken",
      tags: ["Messianic", "Ministry"],
      content: `The Prophecy: Around 700 BC, during the darkest days of Judah's history when the people faced exile and despair, the prophet Isaiah delivered a vision of hope about the coming Messiah's ministry. In [Isaiah 61:1-2](https://www.biblegateway.com/passage/?search=Isaiah+61%3A1-2&version=NIV), God revealed the Messiah's mission: "The Spirit of the Sovereign Lord is on me, because the Lord has anointed me to proclaim good news to the poor. He has sent me to bind up the brokenhearted, to proclaim freedom for the captives and release from darkness for the prisoners..." The prophecy describes the Messiah as one anointed by God's Spirit specifically to minister to society's most vulnerable: the poor, brokenhearted, captives, and prisoners[^84]. The phrase "year of the Lord's favor" refers to the Jubilee year when debts were forgiven and slaves were freed. This prophecy painted a picture of the Messiah as primarily a healer and liberator, not a political conqueror, which contradicted popular messianic expectations of the time[^85].

The Fulfilment: Seven centuries later, Jesus fulfilled this prophecy at the very beginning of His public ministry in the most dramatic way possible. [Luke 4:16-21](https://www.biblegateway.com/passage/?search=Luke+4%3A16-21&version=NIV) records that Jesus returned to His hometown of Nazareth and entered the synagogue on the Sabbath. When handed the scroll of Isaiah, He deliberately found this exact passage and read it aloud to the congregation. After reading, Jesus sat down and made the stunning declaration: "Today this scripture is fulfilled in your hearing."[^86] Jesus consistently ministered to the poor and marginalized, offering them hope and dignity[^87]. He literally "bound up the brokenhearted" through His compassionate healing ministry. The religious leaders of His day were scandalized because Jesus fulfilled Isaiah's prophecy by focusing on mercy and restoration rather than judgment and political revolution.`
    },
    {
      id: "triumphal-entry",
      title: "Triumphal Entry on a Donkey",
      tags: ["Messianic", "Ministry"],
      content: `The Prophecy: Around 520 BC, during the period when the Jewish exiles had returned from Babylon and were rebuilding the temple under Zerubbabel's leadership, the prophet Zechariah received a vision about the coming Messiah's royal entry into Jerusalem. In [Zechariah 9:9](https://www.biblegateway.com/passage/?search=Zechariah+9%3A9&version=NIV), God declared: "Rejoice greatly, Daughter Zion! Shout, Daughter Jerusalem! See, your king comes to you, righteous and victorious, lowly and riding on a donkey, on a colt, the foal of a donkey." This prophecy was revolutionary because it described the Messiah-King as both "victorious" yet "lowly," coming in peace rather than war. In the ancient Near East a king could ride a donkey or mule on occasions of peace, as David had Solomon ride his mule to his coronation (1 Kings 1:33), while war horses symbolised conquest[^88]. The Hebrew word "ani" (עָנִי, lowly/humble) emphasized that this King would not arrive with military pomp and circumstance but with humility and gentleness[^89].

The Fulfilment: Five centuries later, Jesus fulfilled this prophecy during what we now call Palm Sunday. [Matthew 21:1-11](https://www.biblegateway.com/passage/?search=Matthew+21%3A1-11&version=NIV) records that as Jesus approached Jerusalem, He specifically instructed His disciples to bring Him "a donkey tied there, with her colt by her." This fulfilled Zechariah's mention of both animals. Matthew mentions both the donkey and her colt, reflecting Zechariah's parallel lines, while Mark, Luke and John mention only the colt Jesus rode. The crowds spontaneously recognized the prophetic significance, spreading palm branches and their cloaks on the road while shouting "Hosanna to the Son of David!" ([Matthew 21:9](https://www.biblegateway.com/passage/?search=Matthew+21%3A9&version=NIV))[^90][^91][^92]. [John 12:14-16](https://www.biblegateway.com/passage/?search=John+12%3A14-16&version=NIV) explicitly connects this event to Zechariah's prophecy, noting that the disciples later understood its significance.`
    },
    {
      id: "betrayal-friend",
      title: "Betrayed by a Friend",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David wrote a psalm of lament during a time of personal illness and betrayal, when even his closest friends turned against him. In [Psalm 41:9](https://www.biblegateway.com/passage/?search=Psalm+41%3A9&version=NIV), David cried out in anguish: "Even my close friend, someone I trusted, one who shared my bread, has turned against me." The Hebrew phrase "ish shlomi" (אִישׁ שְׁלוֹמִי, man of my peace) indicates someone with whom David had intimate fellowship. The expression "shared my bread" refers to the sacred bond created through eating together, which in ancient Middle Eastern culture was considered one of the strongest expressions of friendship and loyalty. The Holy Spirit inspired David to prophetically describe the Messiah's ultimate suffering from within His inner circle of disciples[^93].

The Fulfilment: A millennium later, Jesus fulfilled this prophecy in the most heartbreaking way possible through the betrayal of Judas Iscariot, one of His twelve chosen apostles. [John 13:18-21](https://www.biblegateway.com/passage/?search=John+13%3A18-21&version=NIV) records that during the Last Supper, Jesus specifically quoted David's psalm, saying: "But this is to fulfill this passage of Scripture: 'He who shared my bread has turned against me.'" Judas had been part of His intimate circle for three years. The betrayal was particularly painful because it came through the act of a kiss, a gesture of affection and greeting, in the Garden of Gethsemane ([Matthew 26:47-50](https://www.biblegateway.com/passage/?search=Matthew+26%3A47-50&version=NIV))[^94][^95]. Judas sold Jesus for thirty pieces of silver to the chief priests, fulfilling multiple prophecies simultaneously.`
    },
    {
      id: "thirty-silver",
      title: "Sold for Thirty Pieces of Silver",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 520 BC, the prophet Zechariah received a complex vision about the rejection and betrayal of the Good Shepherd (the Messiah). In [Zechariah 11:12-13](https://www.biblegateway.com/passage/?search=Zechariah+11%3A12-13&version=NIV), God revealed the precise details of this betrayal: "I told them, 'If you think it best, give me my pay; but if not, keep it.' So they paid me thirty pieces of silver. And the Lord said to me, 'Throw it to the potter,' the handsome price at which they valued me!" The prophecy specified three remarkable details: the exact price (thirty pieces of silver), the sarcastic description of this as a "handsome price" (indicating the insulting nature of the amount), and the connection to a potter[^96]. Thirty pieces of silver was precisely the compensation required by Mosaic law for a slave who was gored by an ox ([Exodus 21:32](https://www.biblegateway.com/passage/?search=Exodus+21%3A32&version=NIV)), making it the price of a slave[^97][^98].

The Fulfilment: Five centuries later, this prophecy was fulfilled in the betrayal of Jesus by Judas Iscariot. [Matthew 26:14-16](https://www.biblegateway.com/passage/?search=Matthew+26%3A14-16&version=NIV) records that Judas went to the chief priests with the calculated question: "What are you willing to give me if I deliver him over to you?" They immediately "counted out for him thirty pieces of silver", the amount Zechariah had prophesied. The irony is profound: they valued the Son of God at the price of a slave, fulfilling Zechariah's sarcastic description of this as a "handsome price." When Judas later felt remorse, he attempted to return the money, but the chief priests refused it, ultimately using the blood money to purchase the potter's field[^99][^100][^98].`
    },
    {
      id: "silver-thrown-temple",
      title: "Silver Thrown in Temple",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 520 BC, continuing the prophetic vision about the betrayal price, Zechariah received specific instructions about what would happen to the thirty pieces of silver. In [Zechariah 11:13](https://www.biblegateway.com/passage/?search=Zechariah+11%3A13&version=NIV), God commanded: "And the Lord said to me, 'Throw it to the potter,' the handsome price at which they valued me! So I took the thirty pieces of silver and threw them to the potter at the house of the Lord." This prophecy contained multiple specific elements: the money would be thrown (Hebrew "shalak" (שָׁלַךְ, throw) indicates a violent casting away)[^101], it would happen at "the house of the Lord" (the temple), and it would be connected to "the potter." The potter's field was typically land where clay was dug, leaving it unsuitable for agriculture but useful as a burial ground[^102].

The Fulfilment: Exactly as prophesied, when Judas realized the consequences of his betrayal, he fulfilled this prophecy. [Matthew 27:3-10](https://www.biblegateway.com/passage/?search=Matthew+27%3A3-10&version=NIV) records: "So Judas threw the money into the temple and left." The chief priests, recognizing this as blood money, decided to "use the money to buy the potter's field as a burial place for foreigners." Matthew explicitly notes this "fulfilled what was spoken by Jeremiah the prophet" (likely conflating Zechariah's prophecy with Jeremiah's previous purchase of a field as a sign of hope in Jeremiah 32:6-15)[^103][^104][^105]. The field became known as "the Field of Blood," and early Christian tradition located it in the Hinnom Valley south of Jerusalem, an area of ancient tombs[^106][^107][^108][^109][^110]. The two details correspond: the money was thrown in the temple and connected to a potter's field.`
    },
    {
      id: "false-witnesses",
      title: "Accused by False Witnesses",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David wrote Psalm 35 during a period of intense persecution when enemies were making false accusations against him. In [Psalm 35:11](https://www.biblegateway.com/passage/?search=Psalm+35%3A11&version=NIV), David cried out: "Ruthless witnesses come forward; they question me on things I know nothing about." The Hebrew word "chamas" (חָמָס, ruthless/violent) describes witnesses driven by malice rather than truth[^111]. The phrase "things I know nothing about" indicates accusations completely fabricated, without any basis in reality. This prophecy revealed that the Messiah, though perfectly innocent, would face a coordinated campaign of false testimony[^112][^113].

The Fulfilment: A millennium later, Jesus faced the scenario David had prophesied during His trials before the Sanhedrin and Pilate. [Matthew 26:59-61](https://www.biblegateway.com/passage/?search=Matthew+26%3A59-61&version=NIV) records: "The chief priests and the whole Sanhedrin were looking for false evidence against Jesus so that they could put him to death. But they did not find any, though many false witnesses came forward." Despite numerous false witnesses coming forward, their testimonies were so contradictory that even this corrupt court couldn't use them. Finally, two witnesses offered a distorted version of Jesus' words about destroying and rebuilding the temple[^114][^115][^116][^117]. Even then, [Mark 14:56-59](https://www.biblegateway.com/passage/?search=Mark+14%3A56-59&version=NIV) notes "their statements did not agree." The desperation of the religious establishment to find any charge against the sinless Son of God fulfilled David's prophecy about ruthless witnesses[^118][^119].`
    },
    {
      id: "silent-accusation",
      title: "Silent Before Accusers",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 700 BC, Isaiah delivered his most detailed prophecy about the suffering Messiah in what scholars call the "Suffering Servant" passage. In [Isaiah 53:7](https://www.biblegateway.com/passage/?search=Isaiah+53%3A7&version=NIV), God revealed a remarkable characteristic of the Messiah's behavior during His trials: "He was oppressed and afflicted, yet he did not open his mouth; he was led like a lamb to the slaughter, and as a sheep before its shearers is silent, so he did not open his mouth." This prophecy used two powerful animal comparisons to describe the Messiah's response to injustice[^120]. The prophecy revealed that the Messiah would choose silence not from inability to defend Himself, but from willing submission to God's redemptive plan. This silence would demonstrate His innocence more powerfully than any words, as His accusers' lies would be exposed by His dignified restraint[^121].

The Fulfilment: Seven centuries later, Jesus fulfilled this prophecy during His trials before both Jewish and Roman authorities. [Matthew 27:12-14](https://www.biblegateway.com/passage/?search=Matthew+27%3A12-14&version=NIV) records: "When he was accused by the chief priests and the elders, he gave no answer. Then Pilate asked him, 'Don't you hear the testimony they are bringing against you?' But Jesus made no reply, not even to a single charge, to the great amazement of the governor." Pilate was astonished by Jesus' silence because defendants typically fought desperately to defend themselves[^122][^123][^124]. Similarly, before Herod, [Luke 23:9](https://www.biblegateway.com/passage/?search=Luke+23%3A9&version=NIV) records Jesus "gave him no answer."[^125][^124] His dignified silence fulfilled Isaiah's prophecy and demonstrated His willing sacrifice.`
    },
    {
      id: "isaiah-53-atonement",
      title: "Suffering Servant: Substitutionary Atonement",
      tags: ["Messianic", "Suffering", "Atonement"],
      content: `The Prophecy: The central theme of the Suffering Servant songs, particularly [Isaiah 52:13-53:12](https://www.biblegateway.com/passage/?search=Isaiah+52%3A13-53%3A12&version=NIV), provides the theological core of the Messianic mission[^126][^25]. In Isaiah 53:5-6, God declared: "But he was pierced (*mecholal*, מְחֹלָל, pierced through, mortally wounded) for our transgressions, he was crushed (*medukka*, מְדֻכָּא) for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed. We all, like sheep, have gone astray, each of us has turned to our own way; and the Lord has laid on him the iniquity of us all."[^127] This prophecy established the doctrine of **penal substitutionary atonement**, meaning the Servant would take the punishment (penalty) required by God's justice onto himself in the place (substitution) of humanity[^128]. The Servant is described as enduring the very punishment, exile, sickness, and death, that Israel and all humanity deserved. The phrases "pierced for our transgressions" and "crushed for our iniquities" signify a fatal suffering specifically for the sins of others[^43].

<?viz prophecy/isaiah-scroll?>


The Fulfilment: This prophecy finds its complete and direct fulfilment in the crucifixion and resurrection of Jesus Christ. The New Testament writers consistently affirm that Jesus died as the ultimate substitute, fulfilling Isaiah's description. [Romans 4:25](https://www.biblegateway.com/passage/?search=Romans+4%3A25&version=NIV) states Jesus "was delivered over to death for our sins and was raised to life for our justification." [1 Peter 2:24](https://www.biblegateway.com/passage/?search=1+Peter+2%3A24&version=NIV) explicitly quotes Isaiah, saying Jesus "himself bore our sins in his body on the cross, so that we might die to sins and live for righteousness; by his wounds you have been healed." Furthermore, the prophecy states He "made intercession for the transgressors" ([Isaiah 53:12](https://www.biblegateway.com/passage/?search=Isaiah+53%3A12&version=NIV)), which Jesus fulfilled when He prayed for His executioners from the cross ([Luke 23:34](https://www.biblegateway.com/passage/?search=Luke+23%3A34&version=NIV))[^129]. His sinless life ensured He was the unblemished sacrifice, and His resurrection confirmed that the Father accepted His substitutionary payment.

**See also:** [Jewish Objections to Jesus as Messiah](/categories/prophecy#section-jewish-objections), [Is It Just for an Innocent Man to Die for the Guilty? (Jesus' Claims)](/categories/jesus#section-is-the-atonement-just).
`
    },
    {
      id: "struck-smitten",
      title: "Struck and Spit Upon",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 700 BC, the prophet Isaiah received a vision of the Suffering Servant's willing submission to physical abuse and humiliation. In [Isaiah 50:6](https://www.biblegateway.com/passage/?search=Isaiah+50%3A6&version=NIV), the Messiah declares: "I offered my back to those who beat me, my cheeks to those who pulled out my beard; I did not hide my face from mocking and spitting." Pulling out facial hair was a gesture of ultimate contempt in ancient Middle Eastern culture, and spitting was the most insulting act possible. The phrase "I offered" indicates this was voluntary submission by One who could have prevented it[^130].

The Fulfilment: Seven centuries later, Jesus endured the abuse Isaiah had prophesied, . After the Sanhedrin condemned Jesus, [Matthew 26:67-68](https://www.biblegateway.com/passage/?search=Matthew+26%3A67-68&version=NIV) records: "Then they spit in his face and struck him with their fists. Others slapped him..." The Roman soldiers later continued this pattern of abuse. [Matthew 27:30](https://www.biblegateway.com/passage/?search=Matthew+27%3A30&version=NIV) records: "They spit on him, and took the staff and struck him on the head again and again." The elements of Isaiah's picture recur: Jesus was beaten, suffered facial abuse (spitting directly in His face)[^131][^132], and enduring humiliation. Crucially, Jesus never tried to "hide His face" from this abuse.`
    },
    {
      id: "mocked-scorned",
      title: "Mocked and Scorned",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David penned Psalm 22 during a period of intense suffering. In [Psalm 22:7-8](https://www.biblegateway.com/passage/?search=Psalm+22%3A7-8&version=NIV), David prophetically described the Messiah's experience: "All who see me mock me; they hurl insults, shaking their heads: 'He trusts in the Lord,' they say, 'let the Lord rescue him. Let him deliver him, since he delights in him.'" The prophecy contained specific details about both the physical gestures (head shaking) and the exact nature of the verbal mockery[^133]. These were theological taunts, designed to attack the Messiah's relationship with the Father and question God's love for His Son[^134][^135].

The Fulfilment: A millennium later, at Jesus' crucifixion, this prophecy was fulfilled in both gesture and word. [Matthew 27:39-43](https://www.biblegateway.com/passage/?search=Matthew+27%3A39-43&version=NIV) records: "Those who passed by hurled insults at him, shaking their heads... In the same way the chief priests, the teachers of the law and the elders mocked him... 'He trusts in God. Let God rescue him now if he wants him, for he said, I am the Son of God.'" The head shaking gesture and the exact phraseology, "He trusts in God. Let God rescue him," are virtually identical to David's prophecy[^136]. The word "wants" (Greek "thelo" (θέλω, want)) corresponds to the Hebrew concept of God "delighting" in someone. Matthew presents the correspondence as the fulfilment of Scripture.`
    },
    {
      id: "hands-feet-pierced",
      title: "Hands and Feet Pierced",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David wrote a psalm describing intense suffering that would later be recognized as remarkably prophetic of the Messiah's crucifixion. In [Psalm 22:16](https://www.biblegateway.com/passage/?search=Psalm+22%3A16&version=NIV), David declared: "Dogs surround me, a pack of villains encircles me; they pierce my hands and my feet." Execution by nailing to a cross in the Roman manner lay centuries in the future; the Persians used impalement and suspension, and the Romans developed crucifixion into the form the Gospels describe[^137].

<?viz prophecy/psalm-22?>


The reading of the line is contested, and the dispute matters. The Masoretic Hebrew has כָּאֲרִי (*ka'ari*), "like a lion", which yields "like a lion, my hands and my feet". The Septuagint, translated before the Christian era, reads "they pierced", and a Psalms scroll from Nahal Hever gives a Hebrew form pointing the same way[^138][^139][^140]. The difference in Hebrew is one letter, a long vav against a short yod, which are easily confused. The piercing reading therefore has ancient manuscript support and is not a Christian invention, but it is a text-critical judgement rather than a settled fact, and any case built on this verse should say so[^141].

The Fulfilment: A millennium later, this prophecy was fulfilled during Jesus' crucifixion. [Luke 23:33](https://www.biblegateway.com/passage/?search=Luke+23%3A33&version=NIV) records: "When they came to the place called the Skull, they crucified him there..." Roman soldiers drove nails through Jesus' hands and feet, fulfilling David's prophecy about piercing[^142]. The physical evidence of this piercing became proof of both the crucifixion and resurrection when Jesus appeared to His disciples. [John 20:25-27](https://www.biblegateway.com/passage/?search=John+20%3A25-27&version=NIV) records Thomas's demand: "Unless I see the nail marks in his hands... I will not believe it."[^143][^140] Archaeological evidence from crucifixion victims is scarce, but it confirms the use of nails: the heel bone of a man named Jehohanan, found in a Jerusalem tomb in 1968, is still pierced by an iron nail. The same remains show no clear wound to the hands or forearms, so his arms may have been tied, which is why the Gospels' references to the nail marks in Jesus' hands rest on their own testimony rather than on the archaeology[^144].

**See also:** [Famous Differences: Isaiah 7:14, Psalm 22:16, Deuteronomy 22:28 and John 1:18 (Bible Translations)](/categories/bible-translations#section-famous-differences).
`
    },
    {
      id: "crucified-criminals",
      title: "Crucified with Criminals",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 700 BC, in the climax of his Suffering Servant prophecy, Isaiah revealed a shocking aspect of the Messiah's death: He would be executed alongside criminals despite His perfect innocence. In [Isaiah 53:12](https://www.biblegateway.com/passage/?search=Isaiah+53%3A12&version=NIV), God declared: "...and was numbered with the transgressors. For he bore the sin of many, and made intercession for the transgressors." The Hebrew phrase "nimnah et-posh'im" (נִמְנָה אֶת־פֹּשְׁעִים, numbered with the transgressors) indicates being counted, classified, or reckoned among criminals[^145]. The prophecy revealed the Messiah would be innocent yet would be treated as guilty, fulfilling the core concept of substitutionary atonement.

The Fulfilment: Seven centuries later, this prophecy was fulfilled during Jesus' crucifixion. [Mark 15:27-28](https://www.biblegateway.com/passage/?search=Mark+15%3A27-28&version=NIV) records: "They crucified two rebels with him, one on his right and one on his left. [And the scripture was fulfilled which says, 'He was numbered with the transgressors.']" Verse 28 is absent from the earliest manuscripts of Mark, but Luke 22:37 records Jesus applying Isaiah 53:12 to Himself. Despite Pilate's repeated declarations that he found "no basis for a charge against him" ([Luke 23:4](https://www.biblegateway.com/passage/?search=Luke+23%3A4&version=NIV)), Jesus was executed between two criminals[^146][^147][^148]. Even more remarkably, Isaiah's prophecy about intercession was fulfilled when [Luke 23:34](https://www.biblegateway.com/passage/?search=Luke+23%3A34&version=NIV) records Jesus praying, "Father, forgive them, for they do not know what they are doing," for the very transgressors alongside whom He was executed[^149][^150].`
    },
    {
      id: "garments-divided",
      title: "Garments Divided by Lot",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, continuing his prophetic description of the Messiah's crucifixion in Psalm 22, King David wrote details that seemed impossible to understand until they were fulfilled at the cross. In [Psalm 22:18](https://www.biblegateway.com/passage/?search=Psalm+22%3A18&version=NIV), David declared: "They divide my clothes among them and cast lots for my garment." This prophecy contained a remarkable distinction: "clothes" (plural) being "divided" and a specific "garment" (singular) for which lots would be "cast" (ancient gambling). The prophecy indicated that most of the condemned man's clothing would be distributed, but one particular item would be subject to chance[^151][^152].

The Fulfilment: A thousand years later, this seemingly obscure prophecy was fulfilled at Jesus' crucifixion. [John 19:23-24](https://www.biblegateway.com/passage/?search=John+19%3A23-24&version=NIV) provides the detailed account: "When the soldiers crucified Jesus, they took his clothes, dividing them into four shares... with the undergarment remaining. This garment was seamless... 'Let's not tear it,' they said to one another. 'Let's decide by lot who will get it.' This happened that the scripture might be fulfilled..." The Roman soldiers followed standard procedure by claiming the condemned man's possessions as spoils of war[^153][^154]. They divided Jesus' outer garments but gambled for the seamless inner tunic to preserve its value, fulfilling the prophetic distinction. Seamless woven tunics were known in antiquity, and Roman practice allowed the execution squad to take the condemned man's clothing[^155][^156][^157].`
    },
    {
      id: "gall-vinegar",
      title: "Given Gall and Vinegar",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David composed Psalm 69 during a period of intense suffering. In [Psalm 69:21](https://www.biblegateway.com/passage/?search=Psalm+69%3A21&version=NIV), David cried out: "They put gall in my food and gave me vinegar for my thirst." This prophecy was remarkable because it described two different bitter substances being offered to the suffering Messiah: "gall" (Hebrew "rosh," a bitter/poisonous plant, possibly a crude anesthetic) mixed with food, and "vinegar" (Hebrew "chometz," sour wine) offered for thirst. The offerings would come during a time of mockery and contempt rather than genuine relief[^158].

The Fulfilment: A millennium later, this prophecy was fulfilled during Jesus' crucifixion, occurring in two distinct phases. First, [Matthew 27:34](https://www.biblegateway.com/passage/?search=Matthew+27%3A34&version=NIV) records that when Jesus arrived at Golgotha, "There they offered Jesus wine to drink, mixed with gall; but after tasting it, he refused to drink it." [Mark 15:23](https://www.biblegateway.com/passage/?search=Mark+15%3A23&version=NIV) specifies this was "wine mixed with myrrh," a bitter narcotic substance designed to dull pain. Jesus refused to drink it, choosing to remain fully conscious during His sacrifice[^159][^160][^161]. Later, fulfilling the second part of the prophecy, [John 19:28-30](https://www.biblegateway.com/passage/?search=John+19%3A28-30&version=NIV) records: "Later... Jesus said, 'I am thirsty.' A jar of wine vinegar was there... When he had received the drink, Jesus said, 'It is finished.'" The "wine vinegar" (Greek "oxos" (ὄξος, sour wine)) was the sour vinegar David had prophesied[^162][^158].`
    },
    {
      id: "forsaken-cry",
      title: "Cry of Abandonment",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David opened Psalm 22 with a cry of anguish that transcended his personal experience to prophetically capture the Messiah's darkest moment. In [Psalm 22:1](https://www.biblegateway.com/passage/?search=Psalm+22%3A1&version=NIV), David wrote: "My God, my God, why have you forsaken me? Why are you so far from saving me, so far from my cries of anguish?" The Hebrew "Eli, Eli, lamah azavtani" contains a profound theological mystery, the speaker still maintains relationship with God even while feeling abandoned. The word "azav" (עָזַב, forsaken) means to leave, abandon, or desert completely[^163]. The Spirit was inspiring David to prophetically voice the cry that would come from the Messiah when He would bear the weight of humanity's sin and experience the Father's wrath[^164][^165].

The Fulfilment: A thousand years later, this prophecy reached its climactic fulfilment at "the ninth hour" (about 3 PM) on the day of Jesus' crucifixion. [Matthew 27:46](https://www.biblegateway.com/passage/?search=Matthew+27%3A46&version=NIV) records: "About three in the afternoon Jesus cried out in a loud voice, 'Eli, Eli, lema sabachthani?' (which means 'My God, my God, why have you forsaken me?')." This wasn't merely physical agony but spiritual torment, as Jesus was bearing the sins of the entire world and experiencing the Father's wrath against sin. The sinless Son of God was being treated as if He were sin itself ([2 Corinthians 5:21](https://www.biblegateway.com/passage/?search=2+Corinthians+5%3A21&version=NIV)). The darkness that covered the land during this time symbolized the spiritual darkness Jesus was experiencing as He became our substitute[^166][^167][^168].`
    },
    {
      id: "no-bones-broken",
      title: "No Bones Broken",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 1000 BC, King David wrote Psalm 34 celebrating God's protection. In [Psalm 34:20](https://www.biblegateway.com/passage/?search=Psalm+34%3A20&version=NIV), David declared: "He protects all his bones, not one of them will be broken." This prophecy was connected to an even earlier typological prophecy about the Passover lamb, which God commanded must have no broken bones ([Exodus 12:46](https://www.biblegateway.com/passage/?search=Exodus+12%3A46&version=NIV)). This would be especially significant because Roman crucifixion could be ended by breaking the legs (*crurifragium*) to hasten death by preventing the victim from pushing up to breathe[^169][^170].

The Fulfilment: John presents this as God's control over even the actions of pagan soldiers. [John 19:31-36](https://www.biblegateway.com/passage/?search=John+19%3A31-36&version=NIV) provides the detailed account: "Now it was the day of Preparation... they asked Pilate to have the legs broken... But when they came to Jesus and found that he was already dead, they did not break his legs." The Roman soldiers intended to break Jesus' legs, following standard crucifixion procedure. However, finding Him already dead, they saw no need, ensuring that Jesus, as the perfect Passover Lamb ([1 Corinthians 5:7](https://www.biblegateway.com/passage/?search=1+Corinthians+5%3A7&version=NIV)), would fulfill both David's psalm and the Mosaic typology. John, as an eyewitness, emphasizes this happened so that the scripture would be fulfilled: 'Not one of his bones will be broken.'`
    },
    {
      id: "side-pierced",
      title: "Side Pierced",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 520 BC, the prophet Zechariah received a remarkable prophecy that looked far into the future to the Messiah's death and Israel's eventual recognition of Him. In [Zechariah 12:10](https://www.biblegateway.com/passage/?search=Zechariah+12%3A10&version=NIV), God declared: "They will look on me, the one they have pierced, and they will mourn for him as one mourns for an only child..." This prophecy contained several remarkable elements: the speaker is God, who says "they will look on me", which Christians read as pointing to the divine nature of the Messiah; and this recognition would lead to profound mourning[^171][^172]. The Hebrew word "daqar" (דָּקַר, pierced) means to thrust through or stab, indicating a sharp instrument penetrating the body[^173].

The Fulfilment: This prophecy found its immediate fulfilment during Jesus' crucifixion. [John 19:34-37](https://www.biblegateway.com/passage/?search=John+19%3A34-37&version=NIV) records the fulfilment: "Instead, one of the soldiers pierced Jesus' side with a spear, bringing a sudden flow of blood and water." John, as an eyewitness, specifically connects this piercing to Zechariah's prophecy[^174][^175]. The Roman soldier's spear thrust was intended to confirm Jesus' death, but it fulfilled ancient prophecy and provided evidence that His death was real[^176][^177][^178]. The future aspect of this prophecy continues to be fulfilled as individuals and eventually the nation of Israel recognize Jesus as their Messiah and mourn their rejection of Him. [Revelation 1:7](https://www.biblegateway.com/passage/?search=Revelation+1%3A7&version=NIV) references this prophecy: "Look, he is coming with the clouds, and every eye will see him, even those who pierced him..."[^179][^100]`
    },
    {
      id: "darkness-land",
      title: "Darkness Over the Land",
      tags: ["Messianic", "Suffering"],
      content: `The Prophecy: Around 760 BC, the prophet Amos prophesied about a future "day" of unprecedented divine judgment. In [Amos 8:9](https://www.biblegateway.com/passage/?search=Amos+8%3A9&version=NIV), God declared: "In that day,' declares the Sovereign Lord, 'I will make the sun go down at noon and darken the earth in broad daylight.'" This prophecy was extraordinary because it described a supernatural cosmic event, the sun setting at its highest point (noon) and darkness covering the earth during daylight hours[^180]. This wasn't a normal eclipse, but a sustained period of supernatural darkness. The context in Amos connects this darkness to divine judgment and mourning[^181][^180].

The Fulfilment: Eight centuries later, Amos's prophecy was fulfilled during Jesus' crucifixion. All three synoptic Gospels record this supernatural event: [Matthew 27:45](https://www.biblegateway.com/passage/?search=Matthew+27%3A45&version=NIV) states: "From noon until three in the afternoon darkness came over all the land." This darkness began at noon and lasted for three hours, far longer than any natural eclipse, and occurring during Passover (full moon), making a solar eclipse astronomically impossible[^182]. Julius Africanus, writing in the third century, reports that the historian Thallus explained the darkness away as an eclipse, and that Phlegon recorded a great eclipse and earthquake around AD 32 or 33. Both works survive only in such quotations, so they are suggestive rather than conclusive[^183][^184][^185]. The darkness symbolized God's judgment on sin being poured out on His Son[^186].

**See also:** [Dating the Crucifixion: Eclipse and Seismite (NASA and the Bible)](/categories/nasa#section-crucifixion-earthquake).
`
    },
    {
      id: "buried-rich",
      title: "Buried with the Rich",
      tags: ["Messianic"],
      content: `The Prophecy: Around 700 BC, in the heart of his Suffering Servant prophecy, Isaiah revealed a paradox about the Messiah's burial. In [Isaiah 53:9](https://www.biblegateway.com/passage/?search=Isaiah+53%3A9&version=NIV), God declared: "He was assigned a grave with the wicked, and with the rich in his death, though he had done no violence, nor was any deceit in his mouth." The prophecy contained a remarkable contrast: He would be **assigned** (planned to be buried) with the wicked (executed criminals), but would actually be buried "with the rich in his death." The prophecy also emphasizes the Messiah's innocence, making His execution and subsequent honorable burial even more remarkable[^187].

The Fulfilment: This seemingly contradictory prophecy was fulfilled through the unexpected intervention of a wealthy secret disciple. [Matthew 27:57-60](https://www.biblegateway.com/passage/?search=Matthew+27%3A57-60&version=NIV) records: "As evening approached, there came a rich man from Arimathea, named Joseph, who had himself become a disciple of Jesus... Joseph took the body, wrapped it in a clean linen cloth, and placed it in his own new tomb that he had cut out of the rock." Executed criminals were ordinarily denied an honourable burial, so a common grave was the expected end. Joseph of Arimathea was a wealthy leader of the Council[^188][^189][^190]. [John 19:39-40](https://www.biblegateway.com/passage/?search=John+19%3A39-40&version=NIV) adds that Nicodemus, another wealthy leader, brought costly spices for the burial. Thus Jesus, though assigned to burial with criminals, was actually buried with the rich, fulfilling Isaiah's paradoxical prophecy[^191][^192].`
    },
    {
      id: "resurrection-prophesied",
      title: "Resurrection from Death",
      tags: ["Messianic"],
      content: `The Prophecy: Around 1000 BC, King David wrote Psalm 16 as a song of trust. In [Psalm 16:10](https://www.biblegateway.com/passage/?search=Psalm+16%3A10&version=NIV), David declared: "Because you will not abandon me to the realm of the dead, nor will you let your faithful one see decay." The prophecy promised that God's Holy One would be delivered from death's power and would not remain dead long enough for bodily corruption (*shachath* (שַׁחַת, decay, the pit)) to occur[^193]. Peter argues that this cannot refer to David personally, since he died and his tomb remained.

The Fulfilment: This prophecy is fulfilled, on the Christian reading, in Jesus' resurrection on the third day, as Peter explained on the Day of Pentecost. [Acts 2:25-32](https://www.biblegateway.com/passage/?search=Acts+2%3A25-32&version=NIV) records Peter's explanation, contrasting David's death with the promise: "Seeing what was ahead, he spoke of the resurrection of the Messiah, that he was not abandoned to the realm of the dead, nor did his body see decay"[^194][^195]. Jesus died on Friday afternoon and rose on Sunday morning, on the third day, before the corruption the psalm speaks of could take hold[^196]. The empty tomb discovered by the women ([Luke 24:1-6](https://www.biblegateway.com/passage/?search=Luke+24%3A1-6&version=NIV)) and the subsequent appearances to over 500 witnesses ([1 Corinthians 15:3-8](https://www.biblegateway.com/passage/?search=1+Corinthians+15%3A3-8&version=NIV)) confirmed that Jesus had conquered death.

**See also:** [The Resurrection](/categories/resurrection).
`
    },
    {
      id: "ascension-heaven",
      title: "Ascension to Heaven",
      tags: ["Messianic"],
      content: `The Prophecy: Around 1000 BC, King David wrote Psalm 110 with a profound revelation about the Messiah's divine nature and future exaltation. In [Psalm 110:1](https://www.biblegateway.com/passage/?search=Psalm+110%3A1&version=NIV), David wrote: "The Lord says to my lord: 'Sit at my right hand until I make your enemies a footstool for your feet.'" The verse has "Yahweh" (the LORD) speaking to *adoni* (אֲדֹנִי, "my lord"), a title David gives to someone other than himself[^197][^198]. Christians read the figure as greater than David, the king who wrote the psalm. Jesus Himself used this psalm to challenge the Pharisees about the Messiah's identity ([Matthew 22:41-46](https://www.biblegateway.com/passage/?search=Matthew+22%3A41-46&version=NIV)).

The Fulfilment: This prophecy found its fulfilment in Jesus' ascension to heaven forty days after His resurrection, where He was enthroned at the Father's right hand in glory. [Acts 1:9-11](https://www.biblegateway.com/passage/?search=Acts+1%3A9-11&version=NIV) records the ascension: "After he said this, he was taken up before their very eyes..." [Hebrews 1:3](https://www.biblegateway.com/passage/?search=Hebrews+1%3A3&version=NIV) explains the theological significance: "After he had provided purification for sins, he sat down at the right hand of the Majesty in heaven"[^199]. Peter proclaimed on Pentecost that Jesus' ascension fulfilled David's prophecy ([Acts 2:34-36](https://www.biblegateway.com/passage/?search=Acts+2%3A34-36&version=NIV)), and Paul affirmed that Jesus is now exalted "far above all rule and authority, power and dominion" ([Ephesians 1:20-21](https://www.biblegateway.com/passage/?search=Ephesians+1%3A20-21&version=NIV)).`
    },
    {
      id: "daniel-timing",
      title: "Daniel's 70 Weeks - Precise Timing",
      tags: ["Messianic"],
      content: `The Prophecy: In 538 BC, while in Babylonian exile and studying Jeremiah's prophecy about the 70-year captivity nearing its end, Daniel received one of the most specific messianic prophecies in Scripture. In [Daniel 9:24-27](https://www.biblegateway.com/passage/?search=Daniel+9%3A24-27&version=NIV), the angel Gabriel told Daniel: "Seventy 'sevens' are decreed for your people... to anoint the Most Holy Place. Know and understand this: From the time the word goes out to restore and rebuild Jerusalem until the Anointed One, the ruler, comes, there will be seven 'sevens,' and sixty-two 'sevens.'... After the sixty-two 'sevens,' the Anointed One will be put to death and will have nothing." The Hebrew *shavu'im shiv'im* (שָׁבֻעִים שִׁבְעִים, seventy sevens) names units of seven without saying of what; the "Anointed One, the ruler" is *mashiach nagid* (מָשִׁיחַ נָגִיד, an anointed one, a prince), and "put to death" is *yikkaret mashiach* (יִכָּרֵת מָשִׁיחַ, an anointed one will be cut off), the verb *karat* (כָּרַת, cut off) used in the Law for a person cut off from the people[^200][^201]. This prophecy gave a timeline: 69 weeks (7 + 62 = 69 'sevens' or 483 prophetic years of 360 days each) from a decree to rebuild Jerusalem until the Messiah would come and be 'cut off' (killed)[^202][^203].

The Fulfilment: The best known calculation is Sir Robert Anderson's, later refined by Harold Hoehner. Taking the decree of Artaxerxes to Nehemiah in 445 BC ([Nehemiah 2:1-8](https://www.biblegateway.com/passage/?search=Nehemiah+2%3A1-8&version=NIV)) as the starting point and counting 483 years of 360 days, that is 173,880 days, it arrives at the week of the triumphal entry ([Matthew 21:1-11](https://www.biblegateway.com/passage/?search=Matthew+21%3A1-11&version=NIV)), with the crucifixion following days later[^204][^205][^206].

The calculation carries assumptions that have to be stated. The 360-day "prophetic year" is inferred rather than given in Daniel; the choice of decree is disputed, since Cyrus in 538 BC and Artaxerxes in 458 BC are both candidates; and a crucifixion in 32 AD sits awkwardly with the usual dates of 30 or 33 AD[^207]. Change any one of these and the arithmetic moves by years. What survives the objections is the broad shape of the oracle, which places the coming and cutting off of an anointed one before the destruction of the city and sanctuary in 70 AD, a sequence Daniel sets out in an order that fits the first century[^208][^209]. Critical scholarship dates the book of Daniel to the 160s BC on the strength of its detailed knowledge of the Seleucid period, which would remove the predictive element from the earlier chapters but leaves the seventy weeks material still preceding the events it describes[^210][^211].

<?viz prophecy/seventy-weeks?>

**See also:** [Where Traditional and Critical Scholarship Diverge (The 66 Books)](/categories/bible-books#section-traditional-and-critical).
`
    },
    {
      id: "prophet-like-moses",
      title: "Prophet Like Moses",
      tags: ["Messianic"],
      content: `The Prophecy: Around 1400 BC, near the end of Moses' life, he delivered one of his most significant prophetic declarations. In [Deuteronomy 18:15-19](https://www.biblegateway.com/passage/?search=Deuteronomy+18%3A15-19&version=NIV), Moses declared: "The Lord your God will raise up for you a prophet like me from among you, from your fellow Israelites. You must listen to him." The Hebrew phrase "kamoni" (כָּמֹנִי, like me) suggests not just similarity but a comparable status and role as a deliverer and lawgiver[^212]. Moses emphasized the divine authority of this coming prophet: "I will put my words in his mouth, and he will tell them everything I command him" ([Deuteronomy 18:18](https://www.biblegateway.com/passage/?search=Deuteronomy+18%3A18&version=NIV))[^213][^214].

The Fulfilment: Jesus Christ fulfilled this prophecy as our ultimate prophet like Moses, demonstrating remarkable parallels while surpassing Moses in every aspect. In [Acts 3:20-23](https://www.biblegateway.com/passage/?search=Acts+3%3A20-23&version=NIV), Peter explicitly identified Jesus as this promised prophet, declaring: "For Moses said, 'The Lord your God will raise up for you a prophet like me from among your own people; you must listen to everything he tells you.'"[^215][^216] The parallels are striking: both Moses and Jesus were deliverers of God's people, lawgivers, and workers of extraordinary miracles[^214]. Jesus exceeded Moses' ministry, declaring, "No one has ever seen God, but the one and only Son, who is himself God and is in closest relationship with the Father, has made him known" ([John 1:18](https://www.biblegateway.com/passage/?search=John+1%3A18&version=NIV)). Hebrews 3:5-6 confirms this relationship, declaring that while "Moses was faithful as a servant..." Jesus "is faithful as the Son over God's house".`
    },
    {
      id: "priest-melchizedek",
      title: "Priest After Order of Melchizedek",
      tags: ["Messianic"],
      content: `The Prophecy: In [Psalm 110:4](https://www.biblegateway.com/passage/?search=Psalm+110%3A4&version=NIV), attributed to David around 1000 BC, God declares: "The Lord has sworn and will not change his mind: 'You are a priest forever, in the order of Melchizedek.'" This prophecy was revolutionary because it established a completely different priesthood from the Levitical system[^217]. Melchizedek appeared briefly in [Genesis 14:18-20](https://www.biblegateway.com/passage/?search=Genesis+14%3A18-20&version=NIV) as the mysterious "king of Salem" and "priest of God Most High."[^218] Unlike the Levitical priests who served until death, Melchizedek appeared without recorded genealogy or death, making him a perfect type of eternal priesthood. The prophecy anticipated a Messiah who would combine the offices of king and priest, offices kept separate in Israel, where King Uzziah was struck with leprosy for usurping the priest's role (2 Chronicles 26)[^219].

The Fulfilment: Jesus Christ fulfilled this prophecy as our eternal High Priest after the order of Melchizedek. The book of Hebrews extensively develops this theme, with [Hebrews 5:5-6](https://www.biblegateway.com/passage/?search=Hebrews+5%3A5-6&version=NIV) declaring: "And he says in another place, 'You are a priest forever, in the order of Melchizedek.'" Though Jesus came from the tribe of Judah rather than Levi, He possessed a superior priesthood based on divine appointment. [Hebrews 7:11-17](https://www.biblegateway.com/passage/?search=Hebrews+7%3A11-17&version=NIV) explains that Jesus' priesthood superseded the Levitical system because it was "on the basis of the power of an indestructible life". Jesus "lives forever" and "has a permanent priesthood" ([Hebrews 7:24](https://www.biblegateway.com/passage/?search=Hebrews+7%3A24&version=NIV)), with a work accomplished once for all when he offered himself ([Hebrews 7:27](https://www.biblegateway.com/passage/?search=Hebrews+7%3A27&version=NIV)).`
    },
    {
      id: "stone-rejected",
      title: "Rejected Cornerstone",
      tags: ["Messianic"],
      content: `The Prophecy: Psalm 118, an anonymous psalm of thanksgiving sung at the great festivals, contains a profound prophetic insight about the coming Messiah. In [Psalm 118:22](https://www.biblegateway.com/passage/?search=Psalm+118%3A22&version=NIV), the psalmist declared: "The stone the builders rejected has become the cornerstone." The prophecy's paradox was stunning: the very stone that expert builders (*ma'as* (מָאַס, rejected) - deliberately rejected) would dismiss as unsuitable would somehow become the most important stone (*rosh pinnah* (רֹאשׁ פִּנָּה, chief cornerstone) - chief stone) in God's building project[^220][^221]. This prophecy suggested the rejected stone would experience suffering before exaltation.

The Fulfilment: Jesus Christ fulfilled this prophecy through His rejection by the religious establishment and His subsequent role as the foundation of God's spiritual temple, the Church. Jesus Himself explicitly applied this prophecy to His ministry in [Matthew 21:42](https://www.biblegateway.com/passage/?search=Matthew+21%3A42&version=NIV), asking: "Have you never read in the Scriptures: 'The stone the builders rejected has become the cornerstone...?'"[^222][^223]. The religious leaders, the "builders" of Israel's spiritual house, deliberately rejected Him as the Messiah. Yet through His death and resurrection, Jesus became the cornerstone of the new covenant community. [Acts 4:11](https://www.biblegateway.com/passage/?search=Acts+4%3A11&version=NIV) records Peter's bold declaration to these same religious leaders: "Jesus is 'the stone you builders rejected, which has become the cornerstone.'"[^224][^222] Ephesians 2:20 explains how believers are "built on the foundation of the apostles and prophets, with Christ Jesus himself as the chief cornerstone".`
    },
    {
      id: "light-gentiles",
      title: "Light to the Gentiles",
      tags: ["Messianic"],
      content: `The Prophecy: Around 700 BC, the prophet Isaiah received a remarkable vision that would expand the scope of God's salvation plan beyond Israel. In the second of his great "Servant Songs," Isaiah recorded God's declaration about the Messiah's global mission. In [Isaiah 49:6](https://www.biblegateway.com/passage/?search=Isaiah+49%3A6&version=NIV), the Lord declared: "It is too small a thing for you to be my servant to restore the tribes of Jacob... I will also make you a light for the Gentiles, that my salvation may reach to the ends of the earth." This prophecy was revolutionary for its time, as God's covenant relationship was understood to be exclusively with Israel. The metaphor of "light" (Hebrew "or") suggests both illumination and guidance, indicating the Messiah would enlighten their spiritual darkness[^225].

The Fulfilment: Jesus Christ fulfilled this prophecy by extending God's salvation to encompass all nations. The prophecy's fulfilment began at Jesus' birth when the aged Simeon, holding the infant Christ in the temple, declared in [Luke 2:32](https://www.biblegateway.com/passage/?search=Luke+2%3A32&version=NIV) that this child would be "a light for revelation to the Gentiles and the glory of your people Israel"[^226]. The apostle Paul explicitly connected Jesus' ministry to Isaiah's prophecy in [Acts 13:47](https://www.biblegateway.com/passage/?search=Acts+13%3A47&version=NIV), when he and Barnabas explained their mission to the Gentiles[^227][^228][^229]. [Ephesians 2:11-22](https://www.biblegateway.com/passage/?search=Ephesians+2%3A11-22&version=NIV) beautifully describes how Christ "destroyed the barrier, the dividing wall of hostility" between Jews and Gentiles, creating "one new humanity"[^230]. Christianity today spans every continent, which Christians take as the fulfilment of Isaiah's words[^231][^232].`
    },
    {
      id: "cyrus-named",
      title: "Cyrus Named 150 Years Early",
      tags: ["Historical"],
      content: `The Prophecy: Around 700 BC, approximately 150 years before Cyrus the Great was even born, the prophet Isaiah delivered one of the most specific and remarkable prophecies in Scripture. In [Isaiah 44:28-45:1](https://www.biblegateway.com/passage/?search=Isaiah+44%3A28-45%3A1&version=NIV), God declared: "Who says of Cyrus, 'He is my shepherd and will accomplish all that I please; he will say of Jerusalem, Let it be rebuilt, and of the temple, Let its foundations be laid.' This is what the Lord says to his anointed, to Cyrus..." This prophecy was extraordinary because it named a specific individual by name generations before his birth, foretold his role in allowing Jerusalem's rebuilding, and described his military conquests. Most critical scholars assign Isaiah 40-55 to an anonymous prophet writing in Babylon around 540 BC, when Cyrus was already rising, while conservative scholars defend the unity of the book under Isaiah of Jerusalem, so the force of this prophecy depends on that authorship question[^233][^234].

The Fulfilment: This prophecy was fulfilled 150 years later. Cyrus II of Persia (Cyrus the Great) conquered the Babylonian Empire in 539 BC, as Isaiah had prophesied. The Cyrus Cylinder records his policy of returning deported peoples and their gods to their home cities[^235][^236]. It speaks of Mesopotamian cities and does not name the Jews, though it fits the decree the Bible records[^237][^236]. [Ezra 1:1-4](https://www.biblegateway.com/passage/?search=Ezra+1%3A1-4&version=NIV) records Cyrus's specific decree regarding the Jews: "The Lord, the God of heaven, has given me all the kingdoms of the earth and he has appointed me to build a temple for him at Jerusalem in Judah.'"[^238] The Jewish historian Josephus claimed that Cyrus was motivated to fulfill exactly what had been written about him after reading Isaiah's prophecy mentioning his name.

<?viz img/cyrus-cylinder?>


**See also:** [Archaeological Confirmations of Biblical Figures (Archaeology)](/categories/archaeological#section-biblical-figures).
`
    },
    {
      id: "babylon-fall",
      title: "Fall of Babylon",
      tags: ["Historical"],
      content: `The Prophecy: Around 700 BC, approximately 150 years before Babylon would even rise to become the dominant world empire, the prophet Isaiah delivered one of the most detailed and specific prophecies about the fall of a great nation. In [Isaiah 13:19-22](https://www.biblegateway.com/passage/?search=Isaiah+13%3A19-22&version=NIV), God declared: "Babylon... will be overthrown by God like Sodom and Gomorrah. She will never be inhabited or lived in through all generations; no Arab will pitch his tent there... But desert creatures will lie there, jackals will fill her houses..." The prophecy was remarkable for its specificity: Babylon would be overthrown suddenly, never rebuilt, permanently uninhabited, and become a dwelling place for wild animals[^239][^240][^241]. The prophet Jeremiah added specific details in [Jeremiah 51:26](https://www.biblegateway.com/passage/?search=Jeremiah+51%3A26&version=NIV): "No rock will be taken from you for a cornerstone, nor any stone for a foundation, for you will be desolate forever".

The Fulfilment: Cyrus the Great of Persia took Babylon in 539 BC with little fighting, and the Nabonidus Chronicle records the city falling without a battle[^242][^243][^244][^245]. What followed was not sudden desolation but a long decline: Babylon remained a functioning city under the Persians and Seleucids, Alexander died there in 323 BC while planning to make it his capital, and occupation continued into the Parthian period before the site was gradually abandoned[^246][^247]. The city was never restored as a capital, and today the ruins in modern Iraq stand empty of settled population, though villages lie nearby and Saddam Hussein built a palace overlooking the site and rebuilt sections of it in the 1980s[^248].

<?viz img/nabonidus-chronicle?>


Two qualifications belong here, because the popular version of this prophecy overstates the case. Jeremiah's line that no stone would be taken from Babylon for building has not held in the plain sense: the ruins were quarried for brick over centuries, and inscribed Nebuchadnezzar bricks were reused in later construction across the region[^249][^250]. And the strength of the passage depends on how "never be inhabited" is read, since the site was inhabited for centuries after Cyrus took it[^251]. What the oracles do capture, and what secular history bears out, is that Babylon lost its place among the powers permanently and was never rebuilt as the city it had been[^252].`
    },
    {
      id: "tyre-destruction",
      title: "Destruction of Tyre",
      tags: ["Historical"],
      content: `The Prophecy: In 587 BC, the prophet Ezekiel delivered a detailed prophecy against the wealthy Phoenician city of Tyre. In [Ezekiel 26:3-14](https://www.biblegateway.com/passage/?search=Ezekiel+26%3A3-14&version=NIV), God declared: "I will bring many nations against you... They will destroy the walls of Tyre and pull down her towers; I will scrape away her rubble and make her a bare rock. Out in the sea she will become a place to spread fishnets... You will never be rebuilt, for I the Lord have spoken." The prophecy contained specific details: multiple nations would attack, the city would be scraped to bare rock, its stones and timber would be thrown into the water, and it would never be rebuilt to its former glory[^253][^254]. At the time, Tyre was one of the greatest maritime commercial powers, seemingly impregnable on its island fortress half a mile offshore[^255][^256].

The Fulfilment: Nebuchadnezzar besieged Tyre for thirteen years, from about 585 to 572 BC, and reduced the mainland settlement[^257][^258]. In 332 BC Alexander the Great, unable to reach the island by sea, had his engineers build a causeway to it using rubble, timber and soil taken from the mainland ruins, and took the city[^259][^260]. Modern Tyre stands on the silted remains of that causeway, and stretches of the old mainland site are bare rock where fishermen still dry nets[^261].

The honest difficulty is one the book of Ezekiel raises itself. Ezekiel 26 names Nebuchadnezzar as the agent of destruction, but [Ezekiel 29:17-20](https://www.biblegateway.com/passage/?search=Ezekiel+29%3A17-20&version=NIV) records that he "got no reward" from the campaign and was to be given Egypt instead, which is generally read as an admission that the siege did not achieve what the earlier oracle described[^262][^263][^264][^265]. Conservative interpreters answer that the oracle moves from Nebuchadnezzar to a plural "they" for the later stages, so that Alexander completes what Babylon began; critical scholars read it as a prophecy the book itself corrects[^266][^267][^268][^269]. Tyre also exists today as a city of some two hundred thousand people, so "never be rebuilt" has to be taken as loss of its former standing rather than permanent absence of a city on the site[^270][^271][^256].

<?viz prophecy/tyre?>
`
    },
    {
      id: "nineveh-fall",
      title: "Fall of Nineveh",
      tags: ["Historical"],
      content: `The Prophecy: Around 650 BC, at the height of the Assyrian Empire's power, the prophet Nahum delivered a detailed prophecy about the complete destruction of Nineveh, the empire's magnificent capital. In [Nahum 1:8-10](https://www.biblegateway.com/passage/?search=Nahum+1%3A8-10&version=NIV), God declared: "But with an overwhelming flood he will make an end of Nineveh..." The prophecy was remarkably specific about the method of destruction: an "overwhelming flood" would be key to the city's downfall[^272]. Nahum also prophesied the city's complete destruction[^273][^274].

The Fulfilment: Nineveh fell in 612 BC to a coalition of Babylonians and Medes, within a few decades of the oracle[^275][^276]. The Babylonian Chronicle records the siege, and Diodorus Siculus, writing centuries later, reports that the river rose and broke part of the wall, which is the source of the flood detail; the Chronicle itself does not mention a flood, so the correspondence rests on a later Greek account rather than a contemporary one[^277][^278]. The Assyrian empire did not recover, and the city was never rebuilt[^279][^272]. The claim sometimes added, that the site was lost to history, goes too far: Nineveh's location opposite Mosul was known through antiquity and the Middle Ages, and what the nineteenth century excavations did was uncover the buried palaces rather than rediscover a forgotten place[^280][^281].

`
    },
    {
      id: "egypt-decline",
      title: "Egypt's Decline",
      tags: ["Historical"],
      content: `The Prophecy: Around 587 BC, when Egypt was still considered one of the world's great powers, the prophet Ezekiel delivered a prophecy about Egypt's permanent decline from world dominance. In [Ezekiel 29:15](https://www.biblegateway.com/passage/?search=Ezekiel+29%3A15&version=NIV), God declared: "It will be the lowliest of kingdoms and will never again exalt itself above the other nations. I will make it so weak that it will never again rule over the nations." The prophecy was remarkable because it predicted not Egypt's destruction, but its permanent relegation from superpower status to a secondary regional power. God specified that Egypt would be "desolate among desolated countries" for forty years, then be restored but never to its former glory[^282][^283][^284][^285].

The Fulfilment: Egypt has not held first rank among the powers for two and a half millennia. Nebuchadnezzar campaigned against Egypt without subduing it; the decisive blow came in 525 BC when Cambyses II of Persia conquered the country at Pelusium and made it a satrapy[^286][^287][^288][^289]. For most of the subsequent millennia Egypt was ruled by foreign powers or dynasties: Persian[^290][^284], Greek/Macedonian, Roman, various Islamic caliphates, and Ottoman[^291][^286]. Ptolemaic, Fatimid and Mamluk Egypt were significant regional powers, but Egypt has not regained the imperial dominance of the pharaohs. This long relegation is notable given Egypt's wealth and strategic position[^292].`
    },
    {
      id: "edom-desolation",
      title: "Edom's Desolation",
      tags: ["Historical"],
      content: `The Prophecy: Around 586 BC, the prophet Obadiah delivered a devastating prophecy against Edom, Israel's brother nation descended from Esau, for rejoicing over Jerusalem's fall. In [Obadiah 1:18](https://www.biblegateway.com/passage/?search=Obadiah+1%3A18&version=NIV), God declared through Obadiah: "...they will set him on fire and destroy him. There will be no survivors from Esau's descendants." This prophecy was remarkable in its absoluteness, not merely defeat or subjugation, but complete extinction as a distinct people. The imagery of fire consuming stubble suggested total and irreversible destruction[^293][^294]. Earlier in the same chapter, Obadiah had prophesied that Edom would be "cut down forever" ([Obadiah 1:10](https://www.biblegateway.com/passage/?search=Obadiah+1%3A10&version=NIV))[^295].

The Fulfilment: This prophecy was fulfilled through a gradual but inexorable process that led to Edom's complete extinction as a distinct people[^296]. Beginning around 400 BC, Arab tribes, particularly the Nabataeans, began pressuring the Edomites from their traditional territory in the mountains of Seir[^297]. The Edomites were forced to migrate westward into southern Judah, a region that became known as Idumea. The final blow came during the Maccabean period when John Hyrcanus conquered Idumea around 125 BC and forcibly converted the remaining Edomites to Judaism. This conversion effectively destroyed their distinct national and religious identity[^298][^299]. By the time of Christ, the Edomites had been completely absorbed into the Jewish population, and Herod the Great, an Idumean, ruled as king of the Jews. Today, no people group claims Edomite heritage. Edom therefore ended as a distinct people, as Obadiah said it would, but by conquest and absorption over several centuries rather than by the sudden destruction that the imagery of fire and "no survivors from Esau's descendants" describes.`
    },
    {
      id: "israel-scattering",
      title: "Israel's Scattering",
      tags: ["Historical"],
      content: `The Prophecy: Around 1400 BC, before Israel had even entered the Promised Land, Moses delivered one of the most sobering and detailed prophecies about Israel's future disobedience and subsequent worldwide dispersion. In [Deuteronomy 28:64-67](https://www.biblegateway.com/passage/?search=Deuteronomy+28%3A64-67&version=NIV), Moses prophesied with remarkable specificity: "Then the Lord will scatter you among all nations, from one end of the earth to the other... Among those nations you will find no repose, no resting place for the sole of your foot... You will live in constant suspense, filled with dread both night and day, never sure of your life." Moses described not just geographical dispersion but the psychological and emotional state of this scattered people: anxiety, longing, despair, suspense, and constant fear. The prophecy predicted that despite this scattering, the Jewish people would remain distinct among the nations[^300][^301].

The Fulfilment: This prophecy received its most fulfilment beginning with the destruction of Jerusalem in 70 AD, leading to nearly 1,900 years of Jewish diaspora[^302]. After the Roman siege of Jerusalem under Titus, survivors were sold into slavery and scattered throughout the Roman Empire[^303][^304]. Over subsequent centuries, Jewish communities established themselves literally "from one end of the earth to the other"[^305]. Throughout this dispersion, the Jewish people experienced the conditions Moses had prophesied: they found "no repose" as they were repeatedly expelled from various countries (Spain, England, France)[^306], and they lived with "anxious mind" through countless pogroms, persecutions, and the Holocaust[^307][^308]. Yet remarkably, they maintained their distinct identity, culture, and religion[^309][^301]. Few ancient peoples have survived so long a dispersion with their identity intact.`
    },
    {
      id: "israel-regathering",
      title: "Israel's Regathering",
      tags: ["Historical"],
      content: `The Prophecy: In [Isaiah 11:11-12](https://www.biblegateway.com/passage/?search=Isaiah+11%3A11-12&version=NIV), from the eighth century BC, God declares: "In that day the Lord will reach out his hand a second time to reclaim the surviving remnant of his people from Assyria, from Lower Egypt... He will raise a banner for the nations and gather the exiles of Israel; he will assemble the scattered people of Judah from the four quarters of the earth." [Ezekiel 36:24](https://www.biblegateway.com/passage/?search=Ezekiel+36%3A24&version=NIV) adds: "I will take you out of the nations; I will gather you from all the countries and bring you back into your own land." Those who expect a future national restoration put weight on the phrase "a second time", arguing that the return from Babylon in 538 BC was the first, so a further and wider regathering remains in view[^310][^311].

The Fulfilment: Israel was re-established as a state on **14 May 1948**, after roughly 1,878 years without one, and Jewish immigration since has drawn from more than a hundred countries[^312][^313][^314].

Three qualifications belong with that claim.

**Isaiah 66:8 is an application, not a date.** The verse, "who has ever heard of such things? Can a country be born in a day?", is very often attached to 14 May 1948. In context it is about Zion giving birth to her children, and treating it as a prediction of a particular calendar date goes beyond what the passage says[^315].

**The revival of Hebrew was a deliberate human project, not a language returning from the dead.** Hebrew was never entirely lost. It remained in continuous liturgical, legal and literary use throughout the diaspora, which is why the material for a revival existed at all. What changed was a sustained effort from 1881, associated above all with Eliezer Ben-Yehuda, to extend it into ordinary speech, supported by schools teaching in Hebrew and by a body coining modern vocabulary. It is a genuinely remarkable achievement, and describing it as miraculous misdescribes both the history and the work of the people who did it[^316].

**Whether 1948 fulfils prophecy at all is disputed among Christians who hold Scripture to be true.** Dispensational and Christian Zionist readings treat the modern state as a prophetic marker. Covenantal and amillennial readings hold that the restoration promises are fulfilled in Christ and in the church, so a modern political event is not their fulfilment. Preterist readings locate the relevant prophecies in the first century. Scripture's own instruction about the timing of the end is that no one knows it, which is a standing caution against building a schedule on any current event[^317][^318][^319].

**See also:** [End Times](/categories/end-times).
`
    },
    {
      id: "jerusalem-trampled",
      title: "Jerusalem Trampled by Gentiles",
      tags: ["Historical"],
      content: `The Prophecy: Around 30 AD, Jesus delivered one of His most specific prophecies about Jerusalem's future. In [Luke 21:24](https://www.biblegateway.com/passage/?search=Luke+21%3A24&version=NIV), Jesus declared: "They will fall by the sword and will be taken as prisoners to all the nations. Jerusalem will be trampled on by the Gentiles until the times of the Gentiles are fulfilled." This prophecy predicted military defeat, global scattering, and that Jerusalem itself would be controlled by non-Jewish powers ("trampled on by the Gentiles") for a limited period ("until the times of the Gentiles are fulfilled")[^320][^321][^322].

The Fulfilment: This prophecy experienced fulfilment over nearly two millennia, culminating in a dramatic reversal in 1967. The initial fulfilment began in 70 AD when Roman legions under Titus besieged Jerusalem[^323][^324][^325]. The Jewish population "fell by the sword" during the brutal siege, and survivors were "taken as prisoners to all the nations"[^326][^320]. For the next 1,897 years, Jerusalem remained under continuous Gentile control, as prophesied, controlled by Romans, Muslims, Crusaders, Ottoman Turks, and the British[^327][^320]. Then, on **June 7, 1967**, during the Six-Day War, Israeli paratroopers captured the Old City of Jerusalem and the Temple Mount, marking the end of nearly two millennia of Gentile control[^328]. The commander of the Israeli forces, Mordechai Gur, radioed the historic message: "The Temple Mount is in our hands!" Dispensational interpreters see this as a sign that the times of the Gentiles are nearing their end; others read Luke 21:24 as describing the whole period until Christ's return, and note that the Temple Mount itself remains under Islamic administration.`
    },
    {
      id: "temple-destruction",
      title: "Temple Destruction",
      tags: ["Historical"],
      content: `The Prophecy: Around 30 AD, Jesus delivered one of His most shocking and specific prophecies about the destruction of the Second Temple. The temple was an architectural wonder, with some stones weighing over 100 tons[^329][^330]. In this context, Jesus' response must have seemed absolutely impossible. In [Matthew 24:2](https://www.biblegateway.com/passage/?search=Matthew+24%3A2&version=NIV), Jesus declared: "Do you see all these things? Truly I tell you, not one stone here will be left on another; every one will be thrown down."[^331][^332] Jesus also provided a timeline in [Luke 21:32](https://www.biblegateway.com/passage/?search=Luke+21%3A32&version=NIV), saying these events would occur within "this generation."[^333]

The Fulfilment: About forty years later, in 70 AD, this prophecy was fulfilled during the Roman siege of Jerusalem under General Titus. During the siege, Roman soldiers set fire to the temple, and after the city fell Titus ordered the whole city and temple to be demolished[^334][^335]. This literally fulfilled Jesus' prophecy that "not one stone here will be left on another". The historian Josephus, who witnessed these events firsthand, recorded that the rest of the city wall was so thoroughly levelled that visitors arriving afterward would hardly believe the place had ever been inhabited[^336]. The Western Wall is the only visible remnant, but this was part of the retaining wall that supported the Temple Mount platform, not the temple building itself[^337][^338]. This destruction marked the end of the temple-based sacrificial system and greatly enlarged a Jewish diaspora that had existed since the Babylonian exile[^339][^340].

<?viz img/arch-of-titus?>


**See also:** [Traditional and Historical Signs of the End (End Times)](/categories/end-times#section-signs-jesus-named).
`
    },
    {
      id: "fig-tree-generation",
      title: "Fig Tree Generation",
      tags: ["End Times"],
      content: `The Prophecy: In the Olivet Discourse, [Matthew 24:32-34](https://www.biblegateway.com/passage/?search=Matthew+24%3A32-34&version=NIV), Jesus says: "Now learn this lesson from the fig tree: As soon as its twigs get tender and its leaves come out, you know that summer is near. Even so, when you see all these things, you know that it is near, right at the door. Truly I tell you, this generation will certainly not pass away until all these things have happened."[^341][^342]

**The popular reading.** A widely repeated interpretation treats the fig tree as a symbol of Israel, its budding as the founding of the modern state in 1948, and the generation alive in that year as the one that will see Christ return[^343].

That reading runs into two problems, and both are serious enough to set it aside.

**In this saying the fig tree is a seasonal illustration, not a national symbol.** Luke's version of the same saying reads "the fig tree and all the trees", which the symbolic reading cannot absorb: no interpretation turns "all the trees" into a set of nations. The comparison explains itself inside the verse, that leaves appearing mean summer is near, and the fig tree is used because it is a conspicuous seasonal marker in Palestine. Scripture does elsewhere use a fig tree as an image for Israel, in Hosea and in Jesus' cursing of the barren tree, but a symbol available in other passages is not thereby the meaning of this one[^344][^345][^346].

**The arithmetic has already run out.** Taking a generation as the seventy or eighty years of [Psalm 90:10](https://www.biblegateway.com/passage/?search=Psalm+90%3A10&version=NIV) and counting from 1948 yields 2018 or 2028. The first has passed without the return. Every published attempt to date the second coming from 1948 has now either expired or is within a few years of doing so[^347].

**What "this generation" more likely means.** The Greek *genea* (γενεά, generation) most naturally denotes the people alive at the time of speaking. On that reading, the "all these things" that must occur within it are the events the same discourse has just described around the destruction of Jerusalem, which happened about forty years later in 70 AD. Other readings take *genea* in the sense of a kind or type of people, or hold that the discourse alternates between the near horizon of 70 AD and the far horizon of the return. These are live interpretive options; a calculated date is not one of them[^342][^348].

Jesus states in the same discourse that no one knows the day or the hour, not the angels and not the Son. Any reading of the fig tree that yields a date is in conflict with a statement made a few verses later.

**See also:** [The Track Record of Date-Setting (End Times)](/categories/end-times#section-date-setting).
`
    },
    {
      id: "gospel-all-nations",
      title: "Gospel Preached to All Nations",
      tags: ["End Times"],
      content: `The Prophecy: Around 30 AD, Jesus established a crucial prerequisite for His second coming. In [Matthew 24:14](https://www.biblegateway.com/passage/?search=Matthew+24%3A14&version=NIV), Jesus declared: "And this gospel of the kingdom will be preached in the whole world as a testimony to all nations, and then the end will come." This prophecy was remarkable because it required truly global reach, using the Greek word "oikoumene" (οἰκουμένη, whole world) and "ethnos" (all nations/peoples), suggesting every people group would hear the gospel[^349]. Jesus reinforced this global mission in [Acts 1:8](https://www.biblegateway.com/passage/?search=Acts+1%3A8&version=NIV), commanding His disciples to be witnesses "to the ends of the earth."[^350][^351] At the time, the disciples had no means to accomplish such a massive task.

The Fulfilment: The task is still unfinished, and modern translation work and communications have brought it far closer to completion than at any earlier time[^352]. At least portions of the Bible have been translated into more than 4,000 languages[^353], with organizations like Wycliffe Bible Translators working systematically to reach the remaining language groups. Christian mission organizations use GPS technology and demographic research to identify and reach previously unengaged people groups. According to the Joshua Project, there are approximately 17,400 people groups in the world, with about 7,300 still considered 'unreached'[^354]. Mission agencies regard reaching all remaining groups as achievable, but Jesus' warning that no one knows the day or hour means that progress on this task cannot be turned into a timetable for the end, and interpreters disagree about what counts as the gospel having been preached to all nations[^355][^356].`
    },
    {
      id: "knowledge-increase",
      title: "Knowledge Shall Increase",
      tags: ["End Times"],
      content: `The Prophecy: [Daniel 12:4](https://www.biblegateway.com/passage/?search=Daniel+12%3A4&version=NIV) reads: "But you, Daniel, roll up and seal the words of the scroll until the time of the end. Many will go here and there to increase knowledge."[^357][^358]

**The popular reading, and why it does not hold.** A very common interpretation takes the two clauses as predictions of mass air travel and of the modern information explosion. The Hebrew does not support it, and the standard commentaries reject it explicitly rather than merely doubting it[^359].

**What the verse appears to mean.** The verb behind "go here and there" is *shut* (שׁוּט, range over), to range or rove over something. Jeremiah 5:1 uses it of going up and down the streets of Jerusalem looking for something, which is a search rather than a journey. Read together with the first half of the verse, which is about sealing a scroll until an appointed time, the natural sense is that many will range over the sealed book, searching it, and that understanding of it will grow as that time approaches. Jamieson, Fausset and Brown put it directly: the phrase refers to scrutinising the prophecy, running through every page, and not to the rapidity of modern locomotion. The verses immediately following continue the same theme, with the words shut up until the end and the wise being the ones who understand[^360][^361][^362].

The noun is *da'at* (דַּעַת, knowledge), knowledge or understanding. Nothing in it points to technical or scientific knowledge in particular, and in context the knowledge that increases is knowledge of the sealed prophecy[^363][^364].

**On the statistic.** The claim that human knowledge now doubles every twelve to twenty-four months, quoted in a great deal of prophecy material, is not a scientific measurement. It descends from Buckminster Fuller's "knowledge doubling curve" in *Critical Path* (1982), an impressionistic estimate that human knowledge doubled roughly every century until 1900 and every twenty-five years by 1945. Shorter intervals were added later by consultancy and marketing material rather than by research. The volume of published information and the sum of human knowledge are not the same quantity, and there is no agreed method for measuring the second[^365].

None of this makes the verse uninteresting; it limits what may be claimed from it. Daniel 12:4 is about a sealed prophecy becoming intelligible in its own time, and the growth of transport and technology is not its subject[^17][^357].`
    },
    {
      id: "perilous-times",
      title: "Perilous Times in Last Days",
      tags: ["End Times"],
      content: `The Prophecy: Around 67 AD, the apostle Paul wrote his last letter to Timothy with urgent warnings about the future spiritual and moral condition of society[^366][^367]. In [2 Timothy 3:1-5](https://www.biblegateway.com/passage/?search=2+Timothy+3%3A1-5&version=NIV), Paul delivered a remarkably detailed prophecy: "But mark this: There will be terrible times in the last days. People will be lovers of themselves, lovers of money, boastful, proud, abusive, disobedient to their parents, ungrateful, unholy, without love, unforgiving, slanderous, without self-control, brutal, not lovers of the good, treacherous, rash, conceited, lovers of pleasure rather than lovers of God, having a form of godliness but denying its power." The Greek word "chalepos" (χαλεπός, terrible/perilous) describes times that are difficult, dangerous, and morally fierce[^367][^368]. Paul's prophecy painted a picture of complete moral breakdown characterized by extreme narcissism, materialism, family rebellion, emotional coldness, and hedonism[^369].

The Fulfilment: Many Christians see Paul's list in contemporary Western culture: social media and self-promotion for "lovers of themselves"[^370], consumer culture for "lovers of money", public shaming for "unforgiving", and entertainment for "lovers of pleasure rather than lovers of God"[^371]. The description fits, but it would also have fitted many earlier periods, and Paul tells Timothy himself to "have nothing to do with such people" (2 Timothy 3:5), which shows he expected them in Timothy's own day. The New Testament treats the "last days" as the whole period that began with Christ's first coming (Acts 2:17, Hebrews 1:2), so the passage describes the character of this age rather than dating its end.`
    },
    {
      id: "scoffers-coming",
      title: "Scoffers in Last Days",
      tags: ["End Times"],
      content: `The Prophecy: In 2 Peter, traditionally dated around 67 AD (many scholars date it later and doubt Petrine authorship)[^372][^373], the apostle wrote with urgent warnings about end-times deception and apostasy. In [2 Peter 3:3-4](https://www.biblegateway.com/passage/?search=2+Peter+3%3A3-4&version=NIV), Peter declared: "Above all, you must understand that in the last days scoffers will come, scoffing and following their own evil desires. They will say, 'Where is this 'coming' he promised? Ever since our ancestors died, everything goes on as it has since the beginning of creation.'" The Greek word "empaiktai" (ἐμπαῖκται, scoffers) refers to those who mock, ridicule, and treat with contempt[^374][^373][^375]. Peter predicted these scoffers would specifically target the doctrine of Christ's second coming, arguing that the apparent delay proved the promise was false, on the ground that the world has always continued unchanged[^376]. Young earth creationists often identify this with geological uniformitarianism; other interpreters note that the scoffers' claim is about God never intervening, not about the rates of natural processes, which Christian geologists accept[^377].

The Fulfilment: Many Christians see this in the modern era, particularly since the Enlightenment and the rise of scientific naturalism[^378]. Academic institutions often dismiss biblical prophecy as mythological, and popular culture regularly mocks Christian expectation. Philosophical naturalism, which holds that natural processes alone explain all historical and future events and rules out divine judgment, makes essentially the argument Peter describes[^379][^376]. That is a claim of philosophy rather than of science: the regularity of nature, on which science depends, is something Christians also affirm as God's faithfulness, and it gives no reason to deny that God can act or that Christ will return. Scoffing at the return has occurred in every century since, which fits Peter's description of the whole age between the first and second comings.`
    },
    {
      id: "alexander-prophecy",
      title: "Alexander the Great's Conquests",
      tags: ["Historical"],
      content: `The Prophecy: Daniel 8:1 dates this vision to the third year of Belshazzar, around 550 BC. Most critical scholars date the book's composition to about 165 BC, after the events it describes, while conservative scholars defend the traditional 6th-century date; that dispute bears directly on the three Daniel prophecies below. In the vision, Daniel received a remarkable picture of future kingdoms. In [Daniel 8:5-8](https://www.biblegateway.com/passage/?search=Daniel+8%3A5-8&version=NIV), Daniel recorded: "...suddenly a goat with a prominent horn between its eyes came from the west, crossing the whole earth without touching the ground... The goat became very great, but at the height of its power the large horn was broken off, and in its place four prominent horns grew up toward the four winds of heaven." The vision described a future western power that would arise with incredible speed ("without touching the ground") and be characterized by a single dominant leader ("prominent horn"). The angel Gabriel later explained that this referred to the "king of Greece" who would break the power of the "kings of Media and Persia" ([Daniel 8:20-22](https://www.biblegateway.com/passage/?search=Daniel+8%3A20-22&version=NIV))[^380][^381].

The Fulfilment: This prophecy found its fulfilment 200 years later in **Alexander III of Macedon, known as Alexander the Great**. Beginning in 334 BC, Alexander conquered the known world with unprecedented speed, covering over 22,000 miles in just 13 years. That speed fits Daniel's picture of crossing the earth "without touching the ground"[^382][^383]. Alexander's military genius crushed the Persian Empire, fulfilling the vision of the goat charging the two-horned ram. At the height of his power, Alexander died suddenly in Babylon in 323 BC, aged 32, and the "large horn was broken off". After two decades of wars among his successors, the Battle of Ipsus (301 BC) left four main kingdoms under Cassander, Lysimachus, Seleucus and Ptolemy, corresponding to the "four prominent horns grew up toward the four winds of heaven"[^384][^385].

<?viz prophecy/diadochi?>
`
    },
    {
      id: "antiochus-persecution",
      title: "Antiochus Epiphanes Persecution",
      tags: ["Historical"],
      content: `The Prophecy: In a vision dated to the third year of Cyrus (c. 536 BC), Daniel received one of the most detailed and specific prophecies about a future persecutor who would arise from one of Alexander's divided kingdoms. In [Daniel 11:21-35](https://www.biblegateway.com/passage/?search=Daniel+11%3A21-35&version=NIV), Daniel recorded specific details: "He will be succeeded by a contemptible person who has not been given the honor of royalty. He will invade the kingdom... He will return and show favor to those who forsake the holy covenant. His armed forces will rise up to desecrate the temple fortress and will abolish the daily sacrifice. Then they will set up the abomination that causes desolation." The prophecy described a ruler who would gain power through deception, persecute the Jewish faith, desecrate the temple, and establish "the abomination that causes desolation"[^386][^387].

The Fulfilment: This prophecy received its fulfilment over 350 years later in **Antiochus IV Epiphanes** (175-164 BC), the Seleucid king whose persecution of the Jews matched Daniel's predictions closely[^388]. Antiochus was indeed a "contemptible person" who gained the throne through intrigue and bribery rather than legitimate succession. True to the prophecy, he "vented his fury against the holy covenant" by launching systematic persecution against Jewish religion. In 167 BC, his forces desecrated the Jerusalem temple by sacrificing a pig on the altar and erecting a statue of Zeus Olympius, the "abomination that causes desolation" Daniel had prophesied[^389][^390]. He abolished the daily sacrificial system and used "flattery" to corrupt Jewish leaders. However, as Daniel predicted, "the people who know their God will firmly resist him", leading to the Maccabean Revolt[^391][^392][^393]. The campaigns of Daniel 11:21-39 track the history of Antiochus closely. The final verses (11:40-45) are more difficult: they describe a further invasion of Egypt and a death "between the seas and the beautiful holy mountain", whereas Antiochus died in Persia in 164 BC. Critical scholars take this as the point where the author, writing around 165 BC, moves from recorded history to genuine prediction; conservative interpreters instead apply those verses to a future antichrist figure whom Antiochus foreshadows[^394][^395].

<?viz img/antiochus-coin?>
`
    },
    {
      id: "rome-iron-kingdom",
      title: "Roman Empire - Iron Kingdom",
      tags: ["Historical"],
      content: `The Prophecy: Around 603 BC, the date the book gives, Daniel interpreted King Nebuchadnezzar's dream of a great statue representing successive world empires. In [Daniel 2:40-43](https://www.biblegateway.com/passage/?search=Daniel+2%3A40-43&version=NIV), Daniel described the fourth kingdom: "Finally, there will be a fourth kingdom, strong as iron, for iron breaks and smashes everything... Just as you saw that the feet and toes were partly of baked clay and partly of iron, so this will be a divided kingdom; yet it will have some of the strength of iron in it... As iron does not mix with clay, so the people will not remain united." This prophecy described an iron-like empire that would crush all previous kingdoms with overwhelming military might, but would eventually become divided and weakened, mixing with other peoples[^396]. Daniel also prophesied in [Daniel 7:7](https://www.biblegateway.com/passage/?search=Daniel+7%3A7&version=NIV) about a fourth beast that was 'terrifying and frightening and very powerful. It had large iron teeth...'[^397]

The Fulfilment: This prophecy found its fulfilment in the **Roman Empire**, which succeeded the Greek kingdoms and became the dominant world power from 27 BC onward[^398]. Rome's military was characterized by iron weapons and armor, and their legions systematically crushed all opposition with overwhelming force, as Daniel prophesied[^399]. The Romans conquered the remnants of Alexander's divided Greek empire and countless other peoples. However, the empire eventually became 'divided' as prophesied, first into Eastern and Western portions (395 AD), then further fragmented as various barbarian peoples were integrated into Roman society, weakening the empire's cohesion like 'iron mixed with clay'[^400][^401]. This identification of the fourth kingdom with Rome is the traditional Jewish and Christian reading, found in Josephus and the church fathers. Critical scholars instead count Babylon, Media, Persia and Greece, so that the iron kingdom is Alexander's empire and the mixed feet the divided Seleucid and Ptolemaic kingdoms joined by marriage alliances (Daniel 2:43, 11:6), which fits a 2nd-century BC author. The Roman reading depends on treating Media and Persia as one kingdom, as Daniel 8:20 does[^402][^403][^404].

<?viz prophecy/kingdoms?>
`
    }
  ],
  content: `
The Bible's prophecies are claims about the future that can be set against what happened. They range from direct predictions about nations to patterns the New Testament reads as fulfilled in Jesus, and each stands or falls on its own merits.

<?viz prophecy/arcs?>

<?viz prophecy/gaps?>
`,
                sources: [
    "1. [Reference] J. Barton Payne. 'Encyclopedia of Biblical Prophecy: The Complete Guide to Scriptural Predictions and Their Fulfilment' (1973). 1,817 predictive entries across 8,352 verses. https://archive.org/details/encyclopediaofbi0000payn",
    "2. [Academic] Andrews University Seminary Studies. Review of Payne's 'Encyclopedia of Biblical Prophecy,' on its method of counting. https://digitalcommons.andrews.edu/cgi/viewcontent.cgi?article=1339&context=auss",
    "3. [Christian Source] FIRM Israel. 'How Many Messianic Prophecies Did Jesus Fulfill in Scripture?' An example of the counts in circulation. https://firmisrael.org/learn/how-many-messianic-prophecies-did-jesus-fulfill/",
    "4. [Encyclopedia] 'Types in Scripture.' Catholic Encyclopedia (1913), New Advent. https://www.newadvent.org/cathen/15107a.htm",
    "5. [Wikipedia] 'Typology (theology).' https://en.wikipedia.org/wiki/Typology_(theology)",
    "6. [Primary Source] Peter W. Stoner. 'Science Speaks,' chapter 3, 'The Christ of Prophecy.' The 1 in 10^17 calculation and the silver dollar illustration in Stoner's own words. https://sciencespeaks.dstoner.net/Christ_of_Prophecy.html",
    "7. [Academic] Association of Christians in the Mathematical Sciences (Taylor University). 'Examining the Probability of Christ Fulfilling Prophecies.' Assessment of the method and of the estimates it depends on. https://pillars.taylor.edu/cgi/viewcontent.cgi?article=1005&context=acms-2024",
    "8. [Reference] Don's Notes. 'Stoner's Probability.' Worked criticism of the independence assumption in the calculation. https://donsnotes.com/religion/stoners_probability.html",
    "9. [Wikipedia] Peter Stoner. Publication history, the Hartzler foreword, and the later reception of the calculation. https://en.wikipedia.org/wiki/Peter_Stoner",
    "10. [Primary Source] Don W. Stoner. 'A Warning to Apologists,' introduction to the online edition of Peter Stoner's 'Science Speaks.' https://sciencespeaks.dstoner.net/",
    "11. [Wikipedia] 'Dead Sea Scrolls.' https://en.wikipedia.org/wiki/Dead_Sea_Scrolls",
    "12. [Wikipedia] 'Isaiah Scroll.' The Great Isaiah Scroll (1QIsa-a) and its dating. https://en.wikipedia.org/wiki/Isaiah_Scroll",
    "13. [Primary Source] Israel Antiquities Authority. The Leon Levy Dead Sea Scrolls Digital Library. https://www.deadseascrolls.org.il/",
    "14. [Wikipedia] 'Septuagint.' https://en.wikipedia.org/wiki/Septuagint",
    "15. [Primary Source] Bible Gateway. Sirach, Prologue (NRSVUE). https://www.biblegateway.com/passage/?search=Sirach+Prologue&version=NRSVUE",
    "16. [Commentary] Bible Hub. 'Commentaries on Micah 5:2.' https://biblehub.com/commentaries/micah/5-2.htm",
    "17. [Wikipedia] Book of Daniel. Composition, setting and interpretation. https://en.wikipedia.org/wiki/Book_of_Daniel",
    "18. [Apologetics] GotQuestions.org. 'Summary of the Book of Daniel.' Including its date and authorship. https://www.gotquestions.org/book-of-Daniel.html",
    "19. [Primary Source] Maimonides, Mishneh Torah, Kings and Wars 11. Sefaria. https://www.sefaria.org/Mishneh_Torah,_Kings_and_Wars.11",
    "20. [Encyclopedia] Jewish Encyclopedia (1906). 'Jesus of Nazareth.' https://www.jewishencyclopedia.com/articles/8616-jesus-of-nazareth",
    "21. [Reference] Judaism 101. 'Mashiach: The Messiah.' https://www.jewfaq.org/mashiach",
    "22. [Primary Source] Babylonian Talmud, Sanhedrin 98a. Sefaria. https://www.sefaria.org/Sanhedrin.98a",
    "23. [Primary Source] Rashi on Isaiah 53:3. Sefaria. https://www.sefaria.org/Rashi_on_Isaiah.53.3",
    "24. [Primary Source] Targum Jonathan on Isaiah 52:13. Sefaria. https://www.sefaria.org/Targum_Jonathan_on_Isaiah.52.13",
    "25. [Commentary] Bible Hub. 'Commentaries on Isaiah 52:13.' https://biblehub.com/commentaries/isaiah/52-13.htm",
    "26. [Primary Source] Babylonian Talmud, Sanhedrin 98b. Sefaria. https://www.sefaria.org/Sanhedrin.98b",
    "27. [Lexicon] Bible Hub. Hebrew 259, echad. https://biblehub.com/hebrew/259.htm",
    "28. [Primary Source] Aish. 'Why Jews Don't Believe in Jesus.' https://aish.com/why-jews-dont-believe-in-jesus/",
    "29. [Lexicon] Bible Hub. Hebrew 3173, yachid. https://biblehub.com/hebrew/3173.htm",
    "30. [Apologetics] Got Questions. 'Why Are Jesus' Genealogies in Matthew and Luke So Different?' (2025). https://gotquestions.org/Jesus-genealogy.html",
    "31. [Lexicon] Bible Hub. Hebrew 817, asham. https://biblehub.com/hebrew/817.htm",
    "32. [Commentary] Commentaries on Isaiah 53:10. Bible Hub. https://biblehub.com/commentaries/isaiah/53-10.htm",
    "33. [Wikipedia] 'Michael L. Brown.' https://en.wikipedia.org/wiki/Michael_L._Brown",
    "34. [Apologetics] The Gospel Coalition - Protoevangelium (Genesis 3:15): https://www.thegospelcoalition.org/themelios/article/the-individual-and-collective-offspring-of-the-woman-the-canonical-outworking-of-genesis-315/",
    "35. [Commentary] Bible.org. 'Crushing Satan's Head.' https://bible.org/article/crushing-satans-head",
    "36. [Apologetics] Catholic Answers - Genesis 3:15 Protoevangelium: https://www.catholic.com/bible-navigator/mary%E2%80%99s-immaculate-conception/genesis315",
    "37. [Commentary] Bible Hub. 'Commentaries on Genesis 3:15.' https://biblehub.com/commentaries/genesis/3-15.htm",
    "38. [Commentary] Bible Hub. 'Commentaries on Galatians 4:4.' https://biblehub.com/commentaries/galatians/4-4.htm",
    "39. [Commentary] Bible Hub. 'Commentaries on Matthew 4:1.' https://biblehub.com/commentaries/matthew/4-1.htm",
    "40. [Commentary] Redeemer Bible Church - Seed of the Serpent: https://redeemerbible.org/insights/2020/2/18/seed-of-the-serpent-and-the-seed-of-the-woman",
    "41. [Commentary] Bible Hub. 'Commentaries on Hebrews 2:14.' https://biblehub.com/commentaries/hebrews/2-14.htm",
    "42. [Academic] Bible and Interpretation, University of Arizona. 'Almah in Isaiah 7:14.' Lexical study of the term and of the Septuagint's parthenos. https://bibleinterp.arizona.edu/opeds/hag368019",
    "43. [Reference] Zondervan Academic - Isaiah 53 Suffering Servant: https://zondervanacademic.com/blog/suffering-servant-isaiah-53",
    "44. [Commentary] Bible Hub. 'Commentaries on Isaiah 7:14,' including the near-term reference to the Syro-Ephraimite crisis. https://biblehub.com/commentaries/isaiah/7-14.htm",
    "45. [Academic] Younggwang Kim, Liberty University. 'An Interpretation of Isaiah 7:14 Based on the Birth Motif' (PhD dissertation, 2024). Argues for a near-term and a messianic horizon in the sign. https://digitalcommons.liberty.edu/doctoral/6088",
    "46. [Commentary] Bible Hub. 'Commentaries on Matthew 1:18,' on Matthew's use of the Septuagint text. https://biblehub.com/commentaries/matthew/1-18.htm",
    "47. [Archaeology] Biblical Archaeology Society - Bethlehem Archaeology: https://www.biblicalarchaeology.org/tag/history-of-bethlehem/",
    "48. [Commentary] Bible Hub. 'Commentaries on Joshua 19:15.' https://biblehub.com/commentaries/joshua/19-15.htm",
    "49. [Creationist] Answers in Genesis. 'The Messiah's Birthplace Foretold.' https://answersingenesis.org/jesus/the-messiahs-birthplace-foretold/",
    "50. [Reference] Bible Hub Interlinear Bible. 'Micah 5:2.' https://biblehub.com/interlinear/micah/5-2.htm",
    "51. [Reference] Bible Hub. Strong's Hebrew 5769: olam (long duration, antiquity, futurity). https://biblehub.com/hebrew/5769.htm",
    "52. [Commentary] StudyLight - Census Dictionary: https://www.studylight.org/dictionaries/eng/hbd/c/census.html",
    "53. [Commentary] Commentaries on Luke 2:1. Bible Hub. https://biblehub.com/commentaries/luke/2-1.htm",
    "54. [Reference] Monergism - The Davidic Covenant: https://www.monergism.com/topics/davidic-covenant",
    "55. [Apologetics] John MacArthur - Knots in Christ's Family Tree: Untangling the Lord's Lineage: https://uk.gty.org/library/blog/B171204",
    "56. [Apologetics] GotQuestions.org - The Son of David: https://www.gotquestions.org/Jesus-son-of-David.html",
    "57. [Commentary] Bible Hub. 'Commentaries on Isaiah 9:6.' https://biblehub.com/commentaries/isaiah/9-6.htm",
    "58. [Reference] Bible Hub Interlinear Bible. 'Isaiah 9:6.' https://biblehub.com/interlinear/isaiah/9-6.htm",
    "59. [Lexicon] Bible Hub. Hebrew 1368, gibbor (strong, mighty). https://biblehub.com/hebrew/1368.htm",
    "60. [Commentary] Bible Hub. 'Commentaries on Isaiah 10:21.' https://biblehub.com/commentaries/isaiah/10-21.htm",
    "61. [Commentary] Bible Hub. 'Commentaries on Matthew 4:15.' https://biblehub.com/commentaries/matthew/4-15.htm",
    "62. [Commentary] Bible Hub. 'Commentaries on Luke 1:32.' https://biblehub.com/commentaries/luke/1-32.htm",
    "63. [Primary Source] Sefaria. Targum Jonathan on Isaiah 9:5 (9:6 in English Bibles). https://www.sefaria.org/Targum_Jonathan_on_Isaiah.9.5",
    "64. [Primary Source] Sefaria. Rashi on Isaiah 9:5 (9:6 in English Bibles). https://www.sefaria.org/Rashi_on_Isaiah.9.5",
    "65. [Primary Source] Sefaria. Babylonian Talmud, Sanhedrin 94a. https://www.sefaria.org/Sanhedrin.94a",
    "66. [Commentary] Bible Hub - Hosea 11:1 Fulfillment: https://biblehub.com/commentaries/hosea/11-1.htm",
    "67. [Commentary] Bible Hub. 'Commentaries on Jeremiah 40:1.' https://biblehub.com/commentaries/jeremiah/40-1.htm",
    "68. [Reference] Theology of Work - Weeping for Children (Rachel): https://www.theologyofwork.org/the-high-calling/weeping-children/",
    "69. [Wikipedia] 'Herod the Great.' https://en.wikipedia.org/wiki/Herod_the_Great",
    "70. [Commentary] Commentaries on Matthew 2:16. Bible Hub. https://biblehub.com/commentaries/matthew/2-16.htm",
    "71. [Commentary] Enduring Word - Matthew 2 Commentary: https://enduringword.com/bible-commentary/matthew-2/",
    "72. [Commentary] Bible Hub. 'Commentaries on Jeremiah 31:15.' https://biblehub.com/commentaries/jeremiah/31-15.htm",
    "73. [Commentary] Bible Hub. 'Commentaries on Malachi 3:1.' https://biblehub.com/commentaries/malachi/3-1.htm",
    "74. [Commentary] Bible Hub. 'Commentaries on Isaiah 40:3.' https://biblehub.com/commentaries/isaiah/40-3.htm",
    "75. [Commentary] Bible Hub. 'Commentaries on Matthew 3:4,' comparing John's camel-hair garment and leather belt with Elijah's dress in 2 Kings 1:8. https://biblehub.com/commentaries/matthew/3-4.htm",
    "76. [Reference] Resurrection Church - Galilee of the Gentiles: https://resurrection.church/gps-guide/the-great-light-isaiah-foresaw-shined-in-galilee/",
    "77. [Commentary] Bible Study Tools - Parable Definition: https://www.biblestudytools.com/dictionary/parable/",
    "78. [Commentary] Bible Hub. 'Commentaries on Psalm 78:2.' https://biblehub.com/commentaries/psalms/78-2.htm",
    "79. [Reference] St. Paul Center - Purpose of Parables: https://stpaulcenter.com/posts/does-jesus-purposely-hide-his-teaching-by-using-parables",
    "80. [Commentary] Bible Hub. 'Commentaries on Matthew 13:34.' https://biblehub.com/commentaries/matthew/13-34.htm",
    "81. [Apologetics] GotQuestions - Why Jesus Taught in Parables: https://www.gotquestions.org/Jesus-parables.html",
    "82. [Commentary] Bible Hub. 'Commentaries on Matthew 13:35.' https://biblehub.com/commentaries/matthew/13-35.htm",
    "83. [Wikipedia] 'Parables of Jesus.' https://en.wikipedia.org/wiki/Parables_of_Jesus",
    "84. [Commentary] BibleRef - Isaiah 61:1 Meaning: https://www.bibleref.com/Isaiah/61/Isaiah-61-1.html",
    "85. [Commentary] Bible Hub - Isaiah 61:1 Commentary: https://biblehub.com/commentaries/isaiah/61-1.htm",
    "86. [Commentary] Bible Hub. 'Commentaries on Luke 4:16.' https://biblehub.com/commentaries/luke/4-16.htm",
    "87. [Reference] Somerset Church of Christ - Jesus' Core Mission: https://www.somersetchurchofchrist.com/jesus-core-mission-was-rooted-in-revival/",
    "88. [Reference] Sanctuary First - Donkeys vs Warhorses: https://www.sanctuaryfirst.org.uk/daily-worship/donkeys-warhorses",
    "89. [Reference] eBible - King on a Donkey: https://ebible.com/questions/1595-why-would-a-king-ride-a-donkey-instead-of-a-warhorse",
    "90. [Commentary] Bible Hub. 'Commentaries on Zechariah 9:9.' https://biblehub.com/commentaries/zechariah/9-9.htm",
    "91. [Commentary] Bible Hub. 'Commentaries on Matthew 21:1.' https://biblehub.com/commentaries/matthew/21-1.htm",
    "92. [Commentary] Bible Hub. 'Commentaries on Matthew 21:9.' https://biblehub.com/commentaries/matthew/21-9.htm",
    "93. [Apologetics] About Bible Prophecy - Betrayed by a Friend: https://www.aboutbibleprophecy.com/psalm_41_9.htm",
    "94. [Commentary] Bible Hub. 'Commentaries on Psalm 41:9.' https://biblehub.com/commentaries/psalms/41-9.htm",
    "95. [Commentary] Bible Hub. 'Commentaries on John 13:18.' https://biblehub.com/commentaries/john/13-18.htm",
    "96. [Commentary] Bible Hub - Zechariah 11:12-13 Commentary: https://biblehub.com/commentaries/zechariah/11-12.htm",
    "97. [Commentary] Bible Hub. 'Commentaries on Exodus 21:32.' https://biblehub.com/commentaries/exodus/21-32.htm",
    "98. [Commentary] Bible Hub. 'Commentaries on Matthew 26:15.' https://biblehub.com/commentaries/matthew/26-15.htm",
    "99. [Commentary] Bible Hub. 'Commentaries on Matthew 26:14.' https://biblehub.com/commentaries/matthew/26-14.htm",
    "100. [Reference] Modern Reformation - Messianic Prophecies in Zechariah: https://www.modernreformation.org/resources/articles/the-mod-the-messianic-prophecies-in-the-book-of-zechariah",
    "101. [Lexicon] Bible Hub - Shalak (Throw): https://biblehub.com/hebrew/7993.htm",
    "102. [Commentary] Bible Hub. 'Commentaries on Zechariah 11:13.' https://biblehub.com/commentaries/zechariah/11-13.htm",
    "103. [Commentary] Bible Hub. 'Commentaries on Matthew 27:3.' https://biblehub.com/commentaries/matthew/27-3.htm",
    "104. [Commentary] Bible Hub - Matthew 27:9 Commentary: https://biblehub.com/commentaries/matthew/27-9.htm",
    "105. [Commentary] Bible Hub. 'Commentaries on Matthew 27:5.' https://biblehub.com/commentaries/matthew/27-5.htm",
    "106. [Encyclopedia] 'ACELDAMA.' Jewish Encyclopedia (1906). https://jewishencyclopedia.com/view.jsp?artid=726&letter=A&search=akeldama",
    "107. [Reference] Artza Box - Field of Blood: https://www.artzabox.com/a/blog/holy-land-tours/does-the-field-of-blood-still-exist",
    "108. [Encyclopedia] 'Haceldama.' Catholic Encyclopedia (1913), New Advent. https://www.newadvent.org/cathen/07103b.htm",
    "109. [Wikipedia] 'Akeldama.' https://en.wikipedia.org/wiki/Akeldama",
    "110. [Wikipedia] 'Potter's field.' https://en.wikipedia.org/wiki/Potter%27s_field",
    "111. [Lexicon] Bible Hub - Chamas (Ruthless): https://biblehub.com/hebrew/2554.htm",
    "112. [Commentary] Enduring Word - Psalm 35 Commentary: https://enduringword.com/bible-commentary/psalm-35/",
    "113. [Commentary] Bible Hub. 'Commentaries on Psalm 35:11.' https://biblehub.com/commentaries/psalms/35-11.htm",
    "114. [Reference] Word@Work - False Witnesses Against Christ: https://wordatwork.org.uk/matthew/false-witnesses-against-christ",
    "115. [Commentary] Bible Hub. 'Commentaries on Matthew 26:61.' https://biblehub.com/commentaries/matthew/26-61.htm",
    "116. [Commentary] Bible Hub - Matthew 26:59 Commentary: https://biblehub.com/commentaries/matthew/26-59.htm",
    "117. [Commentary] Bible Hub. 'Commentaries on Matthew 26:60.' https://biblehub.com/commentaries/matthew/26-60.htm",
    "118. [Commentary] Bible Hub. 'Commentaries on Mark 14:56.' https://biblehub.com/commentaries/mark/14-56.htm",
    "119. [Wikipedia] 'Sanhedrin Trial of Jesus.' https://en.wikipedia.org/wiki/Sanhedrin_trial_of_Jesus",
    "120. [Commentary] Enduring Word - Isaiah 53 Commentary: https://enduringword.com/bible-commentary/isaiah-53/",
    "121. [Commentary] Bible Hub. 'Commentaries on Isaiah 53:7.' https://biblehub.com/commentaries/isaiah/53-7.htm",
    "122. [Reference] Feeding On Christ - The Silent, Suffering Savior: https://www.feedingonchrist.com/blog/post/the-silent-suffering-savior-",
    "123. [Commentary] Bible Hub. 'Commentaries on Matthew 27:12.' https://biblehub.com/commentaries/matthew/27-12.htm",
    "124. [Commentary] Bible Hub - Matthew 27:14 Commentary: https://biblehub.com/commentaries/matthew/27-14.htm",
    "125. [Commentary] Bible Hub. 'Commentaries on Luke 23:9.' https://biblehub.com/commentaries/luke/23-9.htm",
    "126. [Wikipedia] 'Servant Songs.' https://en.wikipedia.org/wiki/Servant_songs",
    "127. [Reference] Bible Hub Interlinear Bible. 'Isaiah 53:5.' https://biblehub.com/interlinear/isaiah/53-5.htm",
    "128. [Reference] Servants of Grace - Penal Substitution and Isaiah 53: https://servantsofgrace.org/contemporary-thought-regarding-penal-substitution-as-it-relates-to-isaiah-53/",
    "129. [Commentary] Bible Hub. 'Commentaries on Romans 4:25.' https://biblehub.com/commentaries/romans/4-25.htm",
    "130. [Commentary] Bible Hub - Isaiah 50:6 Willing Suffering: https://biblehub.com/commentaries/isaiah/50-6.htm",
    "131. [Commentary] Enduring Word - Matthew 26:67 Commentary: https://enduringword.com/bible-commentary/matthew-26/",
    "132. [Commentary] Bible Hub. 'Commentaries on Matthew 26:67.' https://biblehub.com/commentaries/matthew/26-67.htm",
    "133. [Commentary] Bible Hub - Psalm 22:7 Commentary: https://biblehub.com/commentaries/psalms/22-7.htm",
    "134. [Reference] Agodman - Mocked on the Cross: https://agodman.com/on-the-cross-christ-suffered-mens-reproach-despising-deriding-sneering-head-shaking-and-mocking/",
    "135. [Wikipedia] 'Psalm 22.' https://en.wikipedia.org/wiki/Psalm_22",
    "136. [Commentary] Bible Hub. 'Commentaries on Matthew 27:39.' https://biblehub.com/commentaries/matthew/27-39.htm",
    "137. [Archaeology] Biblical Archaeology Society - Roman Crucifixion Methods: https://www.biblicalarchaeology.org/daily/biblical-topics/crucifixion/roman-crucifixion-methods-reveal-the-history-of-crucifixion/",
    "138. [Wikipedia] 'They Have Pierced My Hands and My Feet.' https://en.wikipedia.org/wiki/They_have_pierced_my_hands_and_my_feet",
    "139. [Commentary] Bible Hub. 'Commentaries on Psalm 22:16.' https://biblehub.com/commentaries/psalms/22-16.htm",
    "140. [Commentary] Bible Hub - Psalm 22:16 Study: https://biblehub.com/psalms/22-16.htm",
    "141. [Academic] TorahResource. 'Psalm 22:16, Like a Lion or They Pierced?' https://torahresource.com/article/psalm-2216-like-a-lion-or-they-pierced/",
    "142. [Commentary] Bible Hub. 'Commentaries on Luke 23:33.' https://biblehub.com/commentaries/luke/23-33.htm",
    "143. [Commentary] Bible Hub. 'Commentaries on John 20:25.' https://biblehub.com/commentaries/john/20-25.htm",
    "144. [Wikipedia] 'Jehohanan.' The 1968 Giv'at ha-Mivtar ossuary, the nail-pierced heel bone and the reappraisal of the arm wounds. https://en.wikipedia.org/wiki/Jehohanan",
    "145. [Commentary] Bible Hub. 'Commentaries on Isaiah 53:12.' https://biblehub.com/commentaries/isaiah/53-12.htm",
    "146. [Commentary] Bible Hub. 'Commentaries on Mark 15:27.' https://biblehub.com/commentaries/mark/15-27.htm",
    "147. [Commentary] Bible Hub. 'Commentaries on Luke 23:4.' https://biblehub.com/commentaries/luke/23-4.htm",
    "148. [Wikipedia] 'Penitent Thief.' https://en.wikipedia.org/wiki/Penitent_thief",
    "149. [Reference] Rooted Ministry - Father Forgive Them: https://rootedministry.com/father-forgive-them-teaching-jesus-words-from-the-cross-to-teenagers/",
    "150. [Commentary] Bible Hub. 'Commentaries on Luke 23:34.' https://biblehub.com/commentaries/luke/23-34.htm",
    "151. [Commentary] Bible Hub - Casting Lots for Garments: https://biblehub.com/topical/naves/t/the_lot--the_garments_of_jesus_divided_by.htm",
    "152. [Commentary] Bible Hub. 'Commentaries on Psalm 22:18.' https://biblehub.com/commentaries/psalms/22-18.htm",
    "153. [Commentary] Enduring Word - John 19:23-24 Commentary: https://enduringword.com/bible-commentary/john-19/",
    "154. [Commentary] Bible Hub. 'Commentaries on John 19:23.' https://biblehub.com/commentaries/john/19-23.htm",
    "155. [Reference] St. Paul Center - Seamless Robe Significance: https://stpaulcenter.com/posts/jesus-as-high-priest-the-significance-of-the-seamless-robe",
    "156. [Commentary] Bible Hub. 'Commentaries on John 19:24.' https://biblehub.com/commentaries/john/19-24.htm",
    "157. [Wikipedia] 'Seamless Robe of Jesus.' https://en.wikipedia.org/wiki/Seamless_robe_of_Jesus",
    "158. [Commentary] Bible Hub - Psalm 69:21 Commentary: https://biblehub.com/commentaries/psalms/69-21.htm",
    "159. [Commentary] BibleRef - Mark 15:23 Meaning: https://www.bibleref.com/Mark/15/Mark-15-23.html",
    "160. [Commentary] Bible Hub. 'Commentaries on Matthew 27:34.' https://biblehub.com/commentaries/matthew/27-34.htm",
    "161. [Commentary] Bible Hub. 'Commentaries on Mark 15:23.' https://biblehub.com/commentaries/mark/15-23.htm",
    "162. [Commentary] Bible Hub - John 19:29 Commentary: https://biblehub.com/commentaries/john/19-29.htm",
    "163. [Lexicon] Bible Hub - Azab (Forsaken): https://biblehub.com/hebrew/5800.htm",
    "164. [Reference] Radical - Cry of Abandonment (Matthew 27:46): https://radical.net/podcasts/pray-the-word/his-forsakenness-for-our-reconciliation-matthew-2746/",
    "165. [Commentary] Bible Hub. 'Commentaries on Psalm 22:1.' https://biblehub.com/commentaries/psalms/22-1.htm",
    "166. [Reference] Whitney Woollard - Why Have You Forsaken Me: https://www.whitneywoollard.com/sitecontent/my-god-my-god-why-have-you-forsaken-me",
    "167. [Commentary] Bible Hub. 'Commentaries on Matthew 27:46.' https://biblehub.com/commentaries/matthew/27-46.htm",
    "168. [Commentary] Bible Hub. 'Commentaries on 2 Corinthians 5:21.' https://biblehub.com/commentaries/2_corinthians/5-21.htm",
    "169. [Commentary] Bible Hub. 'Commentaries on Psalm 34:20.' https://biblehub.com/commentaries/psalms/34-20.htm",
    "170. [Commentary] Bible Hub. 'Commentaries on John 19:31,' on the Roman practice of breaking the legs (crurifragium) to hasten death. https://biblehub.com/commentaries/john/19-31.htm",
    "171. [Commentary] Enduring Word - Zechariah 12:10 Commentary: https://enduringword.com/bible-commentary/zechariah-12/",
    "172. [Commentary] Bible Hub. 'Commentaries on Zechariah 12:10.' https://biblehub.com/commentaries/zechariah/12-10.htm",
    "173. [Lexicon] Bible Hub - Daqar (Pierced): https://biblehub.com/hebrew/1856.htm",
    "174. [Commentary] Bible Hub. 'Commentaries on John 19:34.' https://biblehub.com/commentaries/john/19-34.htm",
    "175. [Apologetics] Cold Case Christianity - Blood and Water Evidence: https://coldcasechristianity.com/writings/was-john-describing-something-he-saw-or-was-he-trying-to-make-a-point/",
    "176. [Wikipedia] 'Holy Lance.' https://en.wikipedia.org/wiki/Holy_Lance",
    "177. [Apologetics] Catholic Answers - Significance of Blood and Water: https://www.catholic.com/magazine/online-edition/whats-so-important-about-blood-and-water",
    "178. [Lexicon] Bible Hub. Strong's Greek 3057, logché, a lance or spear, the word used in John 19:34. https://biblehub.com/greek/3057.htm",
    "179. [Commentary] Bible Hub. 'Commentaries on Revelation 1:7.' https://biblehub.com/commentaries/revelation/1-7.htm",
    "180. [Commentary] Bible Hub. 'Commentaries on Amos 8:9.' https://biblehub.com/commentaries/amos/8-9.htm",
    "181. [Commentary] BibleRef - Amos 8:9 Meaning: https://www.bibleref.com/Amos/8/Amos-8-9.html",
    "182. [Commentary] Enduring Word - Matthew 27:45 Commentary: https://enduringword.com/bible-commentary/matthew-27/",
    "183. [Reference] Bible History - Crucifixion Darkness: https://www.biblehistory.net/crucifixion_darkness.html",
    "184. [Wikipedia] 'Crucifixion Darkness.' https://en.wikipedia.org/wiki/Crucifixion_darkness",
    "185. [Wikipedia] 'Thallus (historian).' https://en.wikipedia.org/wiki/Thallus_(historian)",
    "186. [Commentary] Bible Hub. 'Commentaries on Matthew 27:45.' https://biblehub.com/commentaries/matthew/27-45.htm",
    "187. [Commentary] Bible Hub. 'Commentaries on Isaiah 53:9.' https://biblehub.com/commentaries/isaiah/53-9.htm",
    "188. [Commentary] Bible Hub. 'Commentaries on Mark 15:43,' on Joseph of Arimathea and the burial in a rich man's tomb. https://biblehub.com/commentaries/mark/15-43.htm",
    "189. [Reference] Christian Publishing House - Joseph of Arimathea: https://christianpublishinghouse.co/2023/12/07/who-was-joseph-of-arimathea-in-the-context-of-the-jewish-sanhedrin/",
    "190. [Commentary] Bible Hub. 'Commentaries on Matthew 27:57.' https://biblehub.com/commentaries/matthew/27-57.htm",
    "191. [Commentary] Bible Hub - John 19:38 Commentary: https://biblehub.com/commentaries/john/19-38.htm",
    "192. [Commentary] Bible Hub. 'Commentaries on John 19:39.' https://biblehub.com/commentaries/john/19-39.htm",
    "193. [Commentary] Bible Hub. 'Commentaries on Psalm 16:10.' https://biblehub.com/commentaries/psalms/16-10.htm",
    "194. [Commentary] Enduring Word - Acts 2:25-32 Commentary: https://enduringword.com/bible-commentary/acts-2/",
    "195. [Commentary] Bible Hub. 'Commentaries on Acts 2:25.' https://biblehub.com/commentaries/acts/2-25.htm",
    "196. [Commentary] BibleRef - Psalm 16:10 Meaning: https://www.bibleref.com/Psalms/16/Psalm-16-10.html",
    "197. [Commentary] BibleRef - Psalm 110:1 Meaning: https://www.bibleref.com/Psalms/110/Psalm-110-1.html",
    "198. [Commentary] Bible Hub. 'Commentaries on Psalm 110:1.' https://biblehub.com/commentaries/psalms/110-1.htm",
    "199. [Commentary] BibleRef - Acts 1:9 Meaning: https://www.bibleref.com/Acts/1/Acts-1-9.html",
    "200. [Reference] Bible Hub Interlinear Bible. 'Daniel 9:24.' https://biblehub.com/interlinear/daniel/9-24.htm",
    "201. [Reference] Bible Hub Interlinear Bible. 'Daniel 9:26.' https://biblehub.com/interlinear/daniel/9-26.htm",
    "202. [Reference] Dr. David O. Dykes Sermon Archive - Daniel's 70 Sevens: https://gabc-archive.org/wp-content/uploads/2018/12/s031900.pdf",
    "203. [Commentary] Bible Hub. 'Commentaries on Daniel 9:24.' https://biblehub.com/commentaries/daniel/9-24.htm",
    "204. [Reference] Reconciliation Outreach - Daniel's 70 Weeks: https://www.reconciliationoutreach.net/teachings/end-times/daniels-70-weeks/",
    "205. [Commentary] Bible Hub. 'Commentaries on Nehemiah 2:1.' https://biblehub.com/commentaries/nehemiah/2-1.htm",
    "206. [Commentary] NeverThirsty. 'What is the Correct Calculation of Daniels 69 Weeks.' https://www.neverthirsty.org/bible-qa/qa-archives/question/what-is-the-correct-calculation-of-daniels-69-weeks/",
    "207. [Academic] Liberty University. 'Correcting Harold Hoehner's Interpretation of Daniel's Seventy Weeks.' https://digitalcommons.liberty.edu/cgi/viewcontent.cgi?article=1208&context=eleu",
    "208. [Academic] Journal of the Evangelical Theological Society. 'Larson, Approximate Fulfillment as the Key to Daniel 9:24-27.' https://etsjets.org/wp-content/uploads/JETS_65.3_491-507_Larson.pdf",
    "209. [Commentary] Bible Hub. 'Commentaries on Daniel 9:25.' https://biblehub.com/commentaries/daniel/9-25.htm",
    "210. [Apologetics] Evidence Unseen. 'The Authorship and Date of Daniel.' https://evidenceunseen.com/old-testament/daniel/difficulties/authorship-of-daniel",
    "211. [Wikipedia] 'Prophecy of Seventy Weeks.' https://en.wikipedia.org/wiki/Prophecy_of_Seventy_Weeks",
    "212. [Commentary] Bible Hub. 'Commentaries on Deuteronomy 18:15.' https://biblehub.com/commentaries/deuteronomy/18-15.htm",
    "213. [Commentary] Bible Hub. 'Commentaries on Deuteronomy 18:18.' https://biblehub.com/commentaries/deuteronomy/18-18.htm",
    "214. [Primary Source] The Superior Word. 'Deuteronomy 18:15-22 (A Prophet Like Moses).' Parallels between Moses and Jesus as lawgiver, mediator and worker of signs. https://superiorword.org/deuteronomy-18-15-22/",
    "215. [Commentary] Enduring Word - Acts 3:20-23 Commentary: https://enduringword.com/bible-commentary/acts-3/",
    "216. [Commentary] Bible Hub. 'Commentaries on Acts 3:20.' https://biblehub.com/commentaries/acts/3-20.htm",
    "217. [Reference] John T. Squires - Priesthood of Melchizedek: https://johntsquires.com/2021/10/12/a-priest-forever-after-the-order-of-melchizedek-hebrews-5-pentecost-21b/",
    "218. [Commentary] Bible Hub. 'Commentaries on Genesis 14:18.' https://biblehub.com/commentaries/genesis/14-18.htm",
    "219. [Commentary] Bible Hub - Psalm 110:4 Commentary: https://biblehub.com/commentaries/psalms/110-4.htm",
    "220. [Reference] Catholic Preaching - Rejected Cornerstone: https://catholicpreaching.com/wp/building-our-life-on-the-rejected-cornerstone-friday-of-the-second-week-of-lent-march-1-2024/",
    "221. [Commentary] Bible Hub. 'Commentaries on Psalm 118:22.' https://biblehub.com/commentaries/psalms/118-22.htm",
    "222. [Reference] Christian Publishing House - The Rejected Stone: https://christianpublishinghouse.co/2025/06/23/the-rejected-stone-that-became-the-cornerstone-psalm-11822/",
    "223. [Commentary] Bible Hub. 'Commentaries on Matthew 21:42.' https://biblehub.com/commentaries/matthew/21-42.htm",
    "224. [Commentary] Bible Hub. 'Commentaries on Acts 4:11.' https://biblehub.com/commentaries/acts/4-11.htm",
    "225. [Apologetics] About Bible Prophecy - Light for the Gentiles: http://www.aboutbibleprophecy.com/isaiah_49_6.htm",
    "226. [Commentary] Bible Hub. 'Commentaries on Luke 2:32.' https://biblehub.com/commentaries/luke/2-32.htm",
    "227. [Commentary] Enduring Word - Acts 13:47 Commentary: https://enduringword.com/bible-commentary/acts-13/",
    "228. [Commentary] Bible Hub. 'Commentaries on Isaiah 49:6.' https://biblehub.com/commentaries/isaiah/49-6.htm",
    "229. [Commentary] Bible Hub. 'Commentaries on Acts 13:47.' https://biblehub.com/commentaries/acts/13-47.htm",
    "230. [Commentary] Bible Hub. 'Commentaries on Ephesians 2:11.' https://biblehub.com/commentaries/ephesians/2-11.htm",
    "231. [Wikipedia] 'Christianity by Country.' https://en.wikipedia.org/wiki/Christianity_by_country",
    "232. [Reference] Christian population change. Pew Research Center. https://www.pewresearch.org/religion/2025/06/09/christian-population-change/",
    "233. [Commentary] Bible Hub. 'Commentaries on Isaiah 44:28.' https://biblehub.com/commentaries/isaiah/44-28.htm",
    "234. [Wikipedia] 'Book of Isaiah.' Composition, including the attribution of chapters 40 to 55 to an anonymous author of the exile. https://en.wikipedia.org/wiki/Book_of_Isaiah",
    "235. [Reference] Bible Commentator - Cyrus Cylinder and Isaiah: https://biblecommentator.com/cyrus-cylinder-isaiah/",
    "236. [Reference] OT in Context. 'How Does the Cyrus Decree Compare to Biblical Text?' https://otincontext.com/learn/context/cyrus-return-decree-comparison",
    "237. [Wikipedia] 'Cyrus Cylinder.' https://en.wikipedia.org/wiki/Cyrus_Cylinder",
    "238. [Commentary] Bible Hub. 'Commentaries on Ezra 1:1.' https://biblehub.com/commentaries/ezra/1-1.htm",
    "239. [Commentary] BibleRef - Isaiah 13:19 Meaning: https://www.bibleref.com/Isaiah/13/Isaiah-13-19.html",
    "240. [Commentary] Bible Hub. 'Commentaries on Isaiah 13:19.' https://biblehub.com/commentaries/isaiah/13-19.htm",
    "241. [Commentary] Bible Hub - Isaiah 13:21 Commentary: https://biblehub.com/commentaries/isaiah/13-21.htm",
    "242. [Commentary] Enduring Word - Daniel 5 Commentary: https://enduringword.com/bible-commentary/daniel-5/",
    "243. [Commentary] Bible Hub. 'Commentaries on Daniel 5:30.' https://biblehub.com/commentaries/daniel/5-30.htm",
    "244. [Primary Source] ABC 7 (Nabonidus Chronicle). Livius.org. https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-7-nabonidus-chronicle/",
    "245. [Wikipedia] 'Nabonidus Chronicle.' https://en.wikipedia.org/wiki/Nabonidus_Chronicle",
    "246. [Apologetics] About Bible Prophecy - Babylon Perpetual Desolation: http://www.aboutbibleprophecy.com/q29.htm",
    "247. [Wikipedia] 'Fall of Babylon.' https://en.wikipedia.org/wiki/Fall_of_Babylon",
    "248. [Encyclopedia] World History Encyclopedia. 'Babylon.' https://www.worldhistory.org/babylon/",
    "249. [Commentary] Bible Hub. 'Commentaries on Jeremiah 51:26.' https://biblehub.com/commentaries/jeremiah/51-26.htm",
    "250. [Wikipedia] 'Babylon.' https://en.wikipedia.org/wiki/Babylon",
    "251. [Encyclopedia] Encyclopaedia Britannica. 'Babylon.' https://www.britannica.com/place/Babylon-ancient-city-Mesopotamia-Asia",
    "252. [Commentary] Enduring Word, David Guzik. 'Isaiah 13, The Burden Against Babylon.' https://enduringword.com/bible-commentary/isaiah-13/",
    "253. [Commentary] Enduring Word - Ezekiel 26 Commentary: https://enduringword.com/bible-commentary/ezekiel-26/",
    "254. [Commentary] Bible Hub. 'Commentaries on Ezekiel 26:3.' https://biblehub.com/commentaries/ezekiel/26-3.htm",
    "255. [Wikipedia] 'Phoenicia.' https://en.wikipedia.org/wiki/Phoenicia",
    "256. [Encyclopedia] World History Encyclopedia. 'Tyre.' https://www.worldhistory.org/Tyre/",
    "257. [Reference] BeliefMap - Tyre Prophecy Fulfilled: https://beliefmap.org/prophecy-fulfilled/tyre",
    "258. [Wikipedia] 'Nebuchadnezzar II.' https://en.wikipedia.org/wiki/Nebuchadnezzar_II",
    "259. [Wikipedia] 'Siege of Tyre (332 BC).' https://en.wikipedia.org/wiki/Siege_of_Tyre_(332_BC)",
    "260. [Academic] Marriner N. Holocene morphogenesis of Alexander the Great's isthmus at Tyre in Lebanon. 2007. https://pubmed.ncbi.nlm.nih.gov/17517668/",
    "261. [Commentary] Bible Hub - Ezekiel 26:14 Commentary: https://biblehub.com/commentaries/ezekiel/26-14.htm",
    "262. [Commentary] Bible Hub. 'Commentaries on Ezekiel 29:17.' https://biblehub.com/commentaries/ezekiel/29-17.htm",
    "263. [Wikipedia] 'Ezekiel 26.' https://en.wikipedia.org/wiki/Ezekiel_26",
    "264. [Reference] BeliefMap. 'Ezekiel 29 Admits Failure?' https://beliefmap.org/prophecy-fulfilled/tyre/ezekiel29-admits-failure",
    "265. [Academic] Protestant Theological University. 'When Prophecy Does Not Come True.' https://www.pthu.nl/en/bibleblog/2024/10/when-prophecy-doesnt-come-true/",
    "266. [Academic] Tyndale Bulletin. 'Udd, K. Prediction and Foreknowledge in Ezekiel's Prophecy Against Tyre.' https://www.tyndalebulletin.org/article/29192-prediction-and-foreknowledge-in-ezekiel-s-prophecy-against-tyre.pdf",
    "267. [Archaeology] Associates for Biblical Research. 'Ezekiel 26:1-14, A Proof Text for Inerrancy or Fallibility?' https://biblearchaeology.org/research/divided-kingdom/3304-ezekiel-26114-a-proof-text-for-inerrancy-or-fallibility-of-the-old-testament",
    "268. [Apologetics] Apologetics Press. 'Tyre in Prophecy.' https://apologeticspress.org/tyre-in-prophecy-1790/",
    "269. [Commentary] StudyLight - Ezekiel 26 Commentary: https://www.studylight.org/commentaries/eng/dcc/ezekiel-26.html",
    "270. [Wikipedia] 'Tyre, Lebanon.' https://en.wikipedia.org/wiki/Tyre,_Lebanon",
    "271. [Apologetics] Got Questions. On the prophecy that Tyre would never be rebuilt. https://www.gotquestions.org/Tyre-rebuilt-prophecy.html",
    "272. [Commentary] Bible Hub. 'Commentaries on Nahum 1:8.' https://biblehub.com/commentaries/nahum/1-8.htm",
    "273. [Commentary] StudyLight - Nahum Commentary: https://www.studylight.org/commentaries/eng/dcc/nahum.html",
    "274. [Commentary] Bible Hub - Nahum 1:9 Commentary: https://biblehub.com/commentaries/nahum/1-9.htm",
    "275. [Primary Source] ABC 3 (Fall of Nineveh Chronicle). Livius.org. https://www.livius.org/sources/content/mesopotamian-chronicles-content/abc-3-fall-of-nineveh-chronicle/",
    "276. [Wikipedia] 'Fall of Nineveh.' https://en.wikipedia.org/wiki/Fall_of_Nineveh",
    "277. [Commentary] BibleRef - Nahum 1:8 Meaning: https://www.bibleref.com/Nahum/1/Nahum-1-8.html",
    "278. [Commentary] Bible Hub. 'Commentaries on Nahum 2:6.' https://biblehub.com/commentaries/nahum/2-6.htm",
    "279. [Wikipedia] 'Assyria.' https://en.wikipedia.org/wiki/Assyria",
    "280. [Wikipedia] 'Nineveh.' https://en.wikipedia.org/wiki/Nineveh",
    "281. [Archaeology] Associates for Biblical Research. 'Nahum and Nineveh.' https://biblearchaeology.org/research-articles/nahum-and-nineveh/",
    "282. [Commentary] Enduring Word - Ezekiel 29 Commentary: https://enduringword.com/bible-commentary/ezekiel-29/",
    "283. [Commentary] Bible Hub. 'Commentaries on Ezekiel 29:12.' https://biblehub.com/commentaries/ezekiel/29-12.htm",
    "284. [Commentary] Bible Hub - Ezekiel 29:15 Commentary: https://biblehub.com/commentaries/ezekiel/29-15.htm",
    "285. [Commentary] BibleRef - Ezekiel 29:15 Meaning: https://www.bibleref.com/Ezekiel/29/Ezekiel-29-15.html",
    "286. [Commentary] Bible Hub Q&A - Egypt Lowliest of Kingdoms: https://biblehub.com/q/Why_is_Egypt_made_low_in_Ezekiel_29_15.htm",
    "287. [Academic] 'CAMBYSES.' Encyclopaedia Iranica. https://www.iranicaonline.org/articles/cambyses-opers",
    "288. [Encyclopedia] World History Encyclopedia. 'Cambyses II.' https://www.worldhistory.org/Cambyses_II/",
    "289. [Wikipedia] 'Cambyses II.' https://en.wikipedia.org/wiki/Cambyses_II",
    "290. [Wikipedia] 'Twenty Seventh Dynasty of Egypt.' https://en.wikipedia.org/wiki/Twenty-seventh_Dynasty_of_Egypt",
    "291. [Wikipedia] 'History of Egypt.' https://en.wikipedia.org/wiki/History_of_Egypt",
    "292. [Reference] Bible Authenticity - Egypt's Desolation: https://bibleauthenticity.com/was-egypt-devastated-as-ezekiel-291-16-predicted/",
    "293. [Commentary] Bible Hub. 'Commentaries on Obadiah 1:1,' on the oracle against Edom. https://biblehub.com/commentaries/obadiah/1-1.htm",
    "294. [Commentary] Bible Hub. 'Commentaries on Obadiah 1:18.' https://biblehub.com/commentaries/obadiah/1-18.htm",
    "295. [Commentary] Bible Hub. 'Commentaries on Obadiah 1:10.' https://biblehub.com/commentaries/obadiah/1-10.htm",
    "296. [Encyclopedia] Britannica - Edom Topic Page: https://www.britannica.com/place/Edom",
    "297. [Wikipedia] 'Idumea.' The westward movement of the Edomites into southern Judah under pressure from the Nabataeans and other tribes. https://en.wikipedia.org/wiki/Idumea",
    "298. [Wikipedia] 'John Hyrcanus.' His conquest of Idumea and the forced conversion of the Idumeans. https://en.wikipedia.org/wiki/John_Hyrcanus",
    "299. [Primary Source] Flavius Josephus, Antiquities of the Jews, trans. W. Whiston, 13.9.1. Project Gutenberg. https://www.gutenberg.org/ebooks/2848",
    "300. [Commentary] Bible Hub - Deuteronomy 28:64 Study: https://biblehub.com/study/deuteronomy/28-64.htm",
    "301. [Commentary] Bible Hub. 'Commentaries on Deuteronomy 28:64.' https://biblehub.com/commentaries/deuteronomy/28-64.htm",
    "302. [Apologetics] About Bible Prophecy - Scattering of Israel: https://www.aboutbibleprophecy.com/deuteronomy_28_64.htm",
    "303. [Academic] 'The destruction of the Jerusalem Temple: its meaning and its consequences (Chapter 7) - The Cambridge History of Judaism.' Cambridge University Press. https://www.cambridge.org/core/books/abs/cambridge-history-of-judaism/destruction-of-the-jerusalem-temple-its-meaning-and-its-consequences/A3D597AAE094CCFDCCE188FFD48CD16C",
    "304. [Wikipedia] 'First Jewish–Roman War.' https://en.wikipedia.org/wiki/First_Jewish%E2%80%93Roman_War",
    "305. [Encyclopedia] Jewish Virtual Library - The Diaspora: https://www.jewishvirtuallibrary.org/the-diaspora",
    "306. [Reference] Chosen People Ministries - History of Antisemitism: https://archive.chosenpeople.com/antisemitism-history/",
    "307. [Wikipedia] 'Jewish History.' https://en.wikipedia.org/wiki/Jewish_history",
    "308. [Commentary] Commentaries on Deuteronomy 28:65. Bible Hub. https://biblehub.com/commentaries/deuteronomy/28-65.htm",
    "309. [Wikipedia] 'Jewish Diaspora.' https://en.wikipedia.org/wiki/Jewish_diaspora",
    "310. [Commentary] Bible Hub. 'Commentaries on Ezekiel 36:24.' The promise of gathering from the nations. https://biblehub.com/commentaries/ezekiel/36-24.htm",
    "311. [Commentary] Bible Hub. 'Commentaries on Isaiah 11:11,' on the phrase 'a second time.' https://biblehub.com/commentaries/isaiah/11-11.htm",
    "312. [Wikipedia] Israeli Declaration of Independence. https://en.wikipedia.org/wiki/Israeli_Declaration_of_Independence",
    "313. [Wikipedia] Aliyah. Jewish immigration to the land by period and country of origin. https://en.wikipedia.org/wiki/Aliyah",
    "314. [Primary Source] Declaration of Israel's Independence (1948). Avalon Project, Yale Law School. https://avalon.law.yale.edu/20th_century/israel.asp",
    "315. [Commentary] Bible Hub. 'Commentaries on Isaiah 66:8,' on the birth of Zion in a day. https://biblehub.com/commentaries/isaiah/66-8.htm",
    "316. [Wikipedia] Revival of the Hebrew language. Continuous liturgical use, and the deliberate revival project from 1881. https://en.wikipedia.org/wiki/Revival_of_the_Hebrew_language",
    "317. [Wikipedia] Dispensationalism. The framework that reads the modern state as a prophetic marker. https://en.wikipedia.org/wiki/Dispensationalism",
    "318. [Wikipedia] Supersessionism. The covenantal alternative, and the debate over it. https://en.wikipedia.org/wiki/Supersessionism",
    "319. [Commentary] Commentaries on Matthew 24:36. Bible Hub. https://biblehub.com/commentaries/matthew/24-36.htm",
    "320. [Commentary] Bible Hub. 'Commentaries on Luke 21:24.' https://biblehub.com/commentaries/luke/21-24.htm",
    "321. [Reference] Christians for Israel - Times of the Gentiles: https://www.c4israel.org/ua/%D0%B1%D0%B8%D0%B1%D0%B5%D0%B9%D1%81%D0%BA%D0%B8%D0%B5-%D1%83%D1%87%D0%B5%D0%BD%D0%B8%D1%8F/jerusalem-the-un-and-the-times-of-the-gentiles/",
    "322. [Reference] Compelling Truth - Times of the Gentiles: https://www.compellingtruth.org/times-of-the-Gentiles.html",
    "323. [Reference] EyeWitness to History - Romans Destroy the Temple: http://www.eyewitnesstohistory.com/jewishtemple.htm",
    "324. [Commentary] Bible Hub. 'Commentaries on Luke 21:20.' https://biblehub.com/commentaries/luke/21-20.htm",
    "325. [Wikipedia] 'Titus.' https://en.wikipedia.org/wiki/Titus",
    "326. [Wikipedia] 'Siege of Jerusalem (70 CE).' https://en.wikipedia.org/wiki/Siege_of_Jerusalem_(70_CE)",
    "327. [Wikipedia] 'Aelia Capitolina.' https://en.wikipedia.org/wiki/Aelia_Capitolina",
    "328. [Reference] Jewish History - Six Day War: https://www.jewishhistory.org/the-six-day-war/",
    "329. [Wikipedia] 'Western Wall.' The Herodian retaining wall and the size of its largest stones. https://en.wikipedia.org/wiki/Western_Wall",
    "330. [Commentary] Commentaries on Mark 13:1. Bible Hub. https://biblehub.com/commentaries/mark/13-1.htm",
    "331. [Commentary] Bible Hub. 'Commentaries on Matthew 24:2.' https://biblehub.com/commentaries/matthew/24-2.htm",
    "332. [Commentary] Bible Hub. 'Commentaries on Mark 13:2.' https://biblehub.com/commentaries/mark/13-2.htm",
    "333. [Commentary] Bible Hub. 'Commentaries on Luke 21:32.' https://biblehub.com/commentaries/luke/21-32.htm",
    "334. [Reference] Livius - Titus Siege of Jerusalem: https://www.livius.org/articles/concept/roman-jewish-wars/roman-jewish-wars-4/",
    "335. [Academic] LacusCurtius, University of Chicago. 'War 6.' https://penelope.uchicago.edu/josephus/war-6.html",
    "336. [Academic] LacusCurtius, University of Chicago. Josephus, 'The Jewish War,' Book 7, opening with Titus's order to demolish the city and temple. https://penelope.uchicago.edu/josephus/war-7.html",
    "337. [Academic] 'The Herodian Temple (Chapter 2) - The Cambridge History of Judaism.' Cambridge University Press. https://www.cambridge.org/core/books/abs/cambridge-history-of-judaism/herodian-temple/B9397E1BC3AB3CD01FB4B78B666B5EC0",
    "338. [Wikipedia] 'Second Temple.' https://en.wikipedia.org/wiki/Second_Temple",
    "339. [Reference] Jewish History - Second Temple Destruction: https://www.jewishhistory.org/the-destruction-of-the-second-temple/",
    "340. [Encyclopedia] Britannica - Jewish Diaspora: https://www.britannica.com/topic/Diaspora-Judaism",
    "341. [Commentary] Bible Hub. 'Commentaries on Matthew 24:32.' The fig tree saying. https://biblehub.com/commentaries/matthew/24-32.htm",
    "342. [Lexicon] Bible Hub. Greek 1074, genea. The range of the word translated 'generation.' https://biblehub.com/greek/1074.htm",
    "343. [Apologetics] GotQuestions.org. 'What is the fig tree prophecy?' Sets out the popular Israel-as-fig-tree reading. https://www.gotquestions.org/fig-tree-prophecy.html",
    "344. [Commentary] Bible Hub. 'Commentaries on Luke 21:29,' where the saying reads 'the fig tree and all the trees.' https://biblehub.com/commentaries/luke/21-29.htm",
    "345. [Commentary] StudyLight.org. Verse-by-verse commentary on Matthew 24:32. https://www.studylight.org/commentary/matthew/24-32.html",
    "346. [Apologetics] Ligonier Ministries. 'The Fig Tree and the Temple.' On the fig tree as an image in the Gospels. https://learn.ligonier.org/sermons/mark-fig-tree-and-temple",
    "347. [Commentary] Bible Hub. 'Commentaries on Psalm 90:10,' the seventy or eighty years used in generation calculations. https://biblehub.com/commentaries/psalms/90-10.htm",
    "348. [Commentary] Bible Hub. 'Commentaries on Matthew 24:34,' surveying the readings of 'this generation.' https://biblehub.com/commentaries/matthew/24-34.htm",
    "349. [Commentary] Bible Hub. 'Commentaries on Matthew 24:14.' https://biblehub.com/commentaries/matthew/24-14.htm",
    "350. [Commentary] Bible Hub. 'Commentaries on Acts 1:8.' https://biblehub.com/commentaries/acts/1-8.htm",
    "351. [Wikipedia] 'Great Commission.' https://en.wikipedia.org/wiki/Great_Commission",
    "352. [Commentary] Enduring Word - Matthew 24:14 Commentary: https://enduringword.com/bible-commentary/matthew-24/",
    "353. [Christian Source] Wycliffe Bible Translators. 'Bible translation statistics.' https://wycliffe.org.uk/statistics",
    "354. [Christian Source] Project42. 'Stats,' citing the Joshua Project Global Dashboard: 17,415 people groups, 7,295 unreached. https://www.project42partners.org/stats",
    "355. [Reference] Life Hope & Truth - Gospel Preached to All Nations: https://lifehopeandtruth.com/god/blog/the-meaning-of-matthew-24-14-the-gospel-preached-to-the-whole-world/",
    "356. [Commentary] Bible Hub. 'Commentaries on Colossians 1:6.' https://biblehub.com/commentaries/colossians/1-6.htm",
    "357. [Commentary] Bible Hub. 'Commentaries on Daniel 12:4.' https://biblehub.com/commentaries/daniel/12-4.htm",
    "358. [Commentary] Bible Hub. Revelation 22:19 in parallel translations. https://biblehub.com/revelation/22-19.htm",
    "359. [Commentary] StudyLight.org. Verse-by-verse commentary on Daniel 12:4, rejecting the modern-travel reading. https://www.studylight.org/commentary/daniel/12-4.html",
    "360. [Lexicon] Bible Hub. Hebrew 7751, shut, to rove or range over. https://biblehub.com/hebrew/7751.htm",
    "361. [Commentary] Bible Hub. 'Commentaries on Jeremiah 5:1,' where the same verb denotes searching the streets. https://biblehub.com/commentaries/jeremiah/5-1.htm",
    "362. [Commentary] Bible Hub. 'Commentaries on Daniel 12:9,' the words shut up until the time of the end. https://biblehub.com/commentaries/daniel/12-9.htm",
    "363. [Lexicon] Bible Hub. Hebrew 1847, da'ath, knowledge or understanding. https://biblehub.com/hebrew/1847.htm",
    "364. [Commentary] Bible Hub. 'Commentaries on Daniel 12:10,' on the wise understanding. https://biblehub.com/commentaries/daniel/12-10.htm",
    "365. [Wikipedia] Critical Path (book). Buckminster Fuller's 1982 source of the knowledge-doubling estimate. https://en.wikipedia.org/wiki/Critical_Path_(book)",
    "366. [Wikipedia] 'Second Epistle to Timothy.' https://en.wikipedia.org/wiki/Second_Epistle_to_Timothy",
    "367. [Commentary] Bible Hub. 'Commentaries on 2 Timothy 3:1.' https://biblehub.com/commentaries/2_timothy/3-1.htm",
    "368. [Lexicon] Bible Hub. Strong's Greek 5467, chalepos, difficult, dangerous or fierce, the word used in 2 Timothy 3:1. https://biblehub.com/greek/5467.htm",
    "369. [Reference] Church of the Living God - Perilous Times: https://www.clgonline.org/sermonblog/2020/11/7/the-form-but-not-the-power-2-timothy-31-9",
    "370. [Reference] Biblical Perspectives - 2 Timothy 3:1-8: https://biblicalperspectivesonnarcissism.com/an-explanation-of-2-timothy-31-8/",
    "371. [Commentary] Enduring Word - 2 Timothy 3 Commentary: https://enduringword.com/bible-commentary/2-timothy-3/",
    "372. [Wikipedia] 'Second Epistle of Peter.' https://en.wikipedia.org/wiki/Second_Epistle_of_Peter",
    "373. [Commentary] Bible Hub. 'Commentaries on 2 Peter 3:3.' https://biblehub.com/commentaries/2_peter/3-3.htm",
    "374. [Apologetics] Ligonier - Scoffers in the Last Days: https://learn.ligonier.org/devotionals/his-coming",
    "375. [Lexicon] Bible Hub. Strong's Greek 1703, empaiktés, mocker or scoffer, the word used in 2 Peter 3:3. https://biblehub.com/greek/1703.htm",
    "376. [Commentary] Bible Hub - 2 Peter 3:4 Commentary: https://biblehub.com/commentaries/2_peter/3-4.htm",
    "377. [Creationist] Answers in Genesis - Peter and the Flood: https://answersingenesis.org/days-of-creation/apostle-peter-relates-age-earth-debate/",
    "378. [Commentary] Enduring Word - 2 Peter 3 Commentary: https://enduringword.com/bible-commentary/2-peter-3/",
    "379. [Wikipedia] 'Metaphysical naturalism.' https://en.wikipedia.org/wiki/Metaphysical_naturalism",
    "380. [Commentary] Bible Hub. 'Commentaries on Daniel 8:5.' https://biblehub.com/commentaries/daniel/8-5.htm",
    "381. [Commentary] Bible Hub. 'Commentaries on Daniel 8:20.' https://biblehub.com/commentaries/daniel/8-20.htm",
    "382. [Commentary] Enduring Word - Daniel 8 Commentary (Flying): https://enduringword.com/bible-commentary/daniel-8/",
    "383. [Wikipedia] 'Alexander the Great.' https://en.wikipedia.org/wiki/Alexander_the_Great",
    "384. [Wikipedia] 'Diadochi.' https://en.wikipedia.org/wiki/Diadochi",
    "385. [Commentary] Commentaries on Daniel 8:8. Bible Hub. https://biblehub.com/commentaries/daniel/8-8.htm",
    "386. [Reference] Precept Austin - The Abomination of Desolation: https://www.preceptaustin.org/matthew-24-commentary",
    "387. [Commentary] Bible Hub. 'Commentaries on Daniel 11:21.' https://biblehub.com/commentaries/daniel/11-21.htm",
    "388. [Encyclopedia] Britannica - Antiochus IV Epiphanes: https://www.britannica.com/biography/Antiochus-IV-Epiphanes",
    "389. [Commentary] Enduring Word - Daniel 11 Commentary (Temple Desecration): https://enduringword.com/bible-commentary/daniel-11/",
    "390. [Commentary] Bible Hub. 'Commentaries on Daniel 11:31.' https://biblehub.com/commentaries/daniel/11-31.htm",
    "391. [Academic] ALİ. Antiochus IV. Epiphanes Policy towards the Jews and the Maccabean Revolt (175-163 BC). Gaziantep University Journal of Social Sciences, 2022. https://doi.org/10.21547/jss.1120265",
    "392. [Wikipedia] 'Maccabean Revolt.' https://en.wikipedia.org/wiki/Maccabean_Revolt",
    "393. [Wikipedia] 'Antiochus IV Epiphanes.' https://en.wikipedia.org/wiki/Antiochus_IV_Epiphanes",
    "394. [Encyclopedia] Jewish Virtual Library - Antiochus IV Epiphanes: https://www.jewishvirtuallibrary.org/antiochus",
    "395. [Encyclopedia] World History Encyclopedia. 'Antiochus IV Epiphanes.' https://www.worldhistory.org/Antiochus_IV_Epiphanes/",
    "396. [Commentary] Bible Hub. 'Commentaries on Daniel 2:40.' https://biblehub.com/commentaries/daniel/2-40.htm",
    "397. [Commentary] Bible Hub. 'Commentaries on Daniel 7:7.' https://biblehub.com/commentaries/daniel/7-7.htm",
    "398. [Encyclopedia] World History Encyclopedia - Roman Empire: https://www.worldhistory.org/Roman_Empire/",
    "399. [Commentary] Enduring Word - Daniel 2 Commentary (Iron Kingdom): https://enduringword.com/bible-commentary/daniel-2/",
    "400. [Wikipedia] 'Roman Empire.' https://en.wikipedia.org/wiki/Roman_Empire",
    "401. [Commentary] Commentaries on Daniel 2:43. Bible Hub. https://biblehub.com/commentaries/daniel/2-43.htm",
    "402. [Commentary] BibleRef - Daniel 2:43 Meaning: https://www.bibleref.com/Daniel/2/Daniel-2-43.html",
    "403. [Commentary] Bible Hub. 'Commentaries on Daniel 7:23.' https://biblehub.com/commentaries/daniel/7-23.htm",
    "404. [Commentary] Bible Hub. 'Commentaries on Daniel 2:44.' https://biblehub.com/commentaries/daniel/2-44.htm"
  ],
  lastUpdated: "30-10-2026",
}