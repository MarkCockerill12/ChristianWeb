import type { Topic } from './types'

export const nasa: Topic = {
  id: "nasa",
  title: "NASA & Space Science: Evidence for Biblical History",
  description: `How NASA satellite imagery, astrophysics, and atmospheric data provide scientific context for biblical events`,
  icon: "Zap",
  color: "indigo",
  tags: ["Cosmology", "Archaeology", "Physics", "NASA"],
  verses: [
    { reference: "Joshua 10:12-13", text: "On the day the Lord gave the Amorites over to Israel, Joshua said to the Lord in the presence of Israel: 'Sun, stand still over Gibeon, and you, moon, over the Valley of Aijalon.' So the sun stood still, and the moon stopped, till the nation avenged itself on its enemies." },
    { reference: "Exodus 14:21", text: "Then Moses stretched out his hand over the sea, and all that night the Lord drove the sea back with a strong east wind and turned it into dry land. The waters were divided." },
    { reference: "Genesis 19:24", text: "Then the Lord rained down burning sulfur on Sodom and Gomorrah, from the Lord out of the heavens." },
    { reference: "Acts 2:20", text: "The sun will be turned to darkness and the moon to blood before the coming of the great and glorious day of the Lord." },
    { reference: "Matthew 27:51", text: "At that moment the curtain of the temple was torn in two from top to bottom. The earth shook, the rocks split." },
    { reference: "Isaiah 40:22", text: "He sits enthroned above the circle of the earth, and its people are like grasshoppers. He stretches out the heavens like a canopy, and spreads them out like a tent to live in." },
    { reference: "Job 26:7", text: "He spreads out the northern skies over empty space; he suspends the earth over nothing." }
  ],
  tldr: `Tools built for space exploration, including eclipse catalogues, orbital ephemerides, radar imaging and ocean-wind modelling, can date events precisely and demonstrate that described mechanisms are physically possible. Several biblical narratives sit comfortably alongside that data. One widely repeated claim on this subject rested on a paper retracted in 2025, and several others are plausible reconstructions rather than confirmations.`,
  content: `
Modern science does not disprove the Bible. Tools developed for space exploration, including satellite radar, orbital mechanics software and atmospheric modelling, supply physical context for events recorded in Scripture[^1].

These tools establish that an event was physically possible, and in several cases they date it precisely. They cannot establish that a specific biblical episode occurred exactly as described[^2].

<?viz nasa/scorecard?>

`,
  subtopics: [
    {
      id: "joshua-long-day",
      title: "Joshua's Long Day and the 1207 BC Eclipse",
      tags: ["Old Testament"],
      content: `
The popular story that NASA computers discovered a missing day in history is fiction. It goes back to C. A. L. Totten's 1890 book on Joshua's long day and Harry Rimmer's retelling in the 1930s, predates NASA entirely, and no such calculation is possible, since orbital models are calibrated from observations and therefore cannot reveal a gap in them[^3].

The serious research is different. Cambridge physicists Colin Humphreys and Graeme Waddington published an analysis in *Astronomy & Geophysics* in 2017 proposing that the event was an annular solar eclipse[^4][^5].

*   **The translation argument.** The Hebrew verbs usually rendered "stand still" can carry the sense of ceasing to shine or growing dark, which would describe an eclipse rather than a halt in the earth's rotation[^6].
*   **The date.** Working from eclipse canons, the authors identify an annular eclipse over Canaan on 30 October 1207 BC, which would be the oldest solar eclipse recorded anywhere[^7][^8].
*   **The chronological payoff.** If correct, it fixes an absolute date in the period, with implications for Egyptian chronology and the reign of Merneptah[^8].

The reading depends on a non-standard translation that many Hebraists do not accept, and it requires a particular Exodus chronology. It is a serious peer-reviewed proposal rather than a settled result, and it reinterprets the miracle rather than confirming the traditional reading of it[^9][^5].

**See also:** [Old Testament Archaeological Evidence (Archaeology)](/categories/archaeological#section-old-testament).
`
    },
    {
      id: "red-sea-crossing",
      title: "The Red Sea Crossing and Wind Setdown",
      tags: ["Old Testament"],
      content: `
Carl Drews and Weiqing Han published a study in *PLOS ONE* in 2010, with co-author Han supported in part by the NASA Ocean Vector Winds Science Team, modelling wind setdown, the displacement of shallow water by sustained strong wind[^10].

*   **The simulation.** Using the Regional Ocean Modeling System, the authors found that a sustained east wind of roughly 63 mph over about twelve hours could expose a land bridge several kilometres across in a shallow coastal lagoon[^11].

<?viz nasa/wind-setdown?>

*   **The mechanism matches the text.** Exodus 14:21 attributes the parting to a strong east wind blowing all night, so the model matches the mechanism the narrative itself describes rather than replacing it[^12].
*   **The return.** When the wind drops, water returns rapidly as a bore wave, consistent with the account of the pursuing force being overwhelmed[^13].

The authors modelled a site in the eastern Nile Delta rather than the modern Red Sea, and were explicit that the study demonstrates physical plausibility rather than proving the event occurred. The location of the crossing remains disputed, and a 63 mph wind blowing all night is itself an extreme condition[^14][^15]. Scripture itself attributes the parting to God driving the sea back "with a strong east wind", so a natural mechanism does not reduce the event to chance: on the biblical account the miracle lies in God commanding the wind at the moment Israel needed it, as it does in other providential deliverances.

**See also:** [Is There Evidence for the Exodus? (Archaeology)](/categories/archaeological#section-exodus-evidence).
`
    },
    {
      id: "sodom-gomorrah",
      title: "Sodom and the Retracted Airburst Paper",
      tags: ["Old Testament", "Archaeology"],
      content: `
A widely circulated claim held that a Tunguska-scale cosmic airburst destroyed Tall el-Hammam and inspired the Sodom account. It rested on a 2021 paper in *Scientific Reports* that has since been retracted[^16][^17].

*   **The original claim.** The 2021 paper reported melted pottery, bubbled mudbrick and shocked quartz, arguing for an airburst around 1650 BC[^18].
*   **The mineralogical rebuttal.** A 2022 response by geologists Jaret and Harris found no mineralogic or geochemical evidence of impact, disputing the shocked-quartz identification in particular[^19].
*   **The physics rebuttal.** Boslough and Bruno later showed that the Tunguska comparison rested on errors overestimating temperatures, wind speeds and blast effects[^20].
*   **The retraction.** *Scientific Reports* formally retracted the paper on 24 April 2025. Several authors disagreed with the decision and stated an intention to republish with new data[^21][^22].

Melted material at the site is real and still requires explanation, and Tall el-Hammam remains a significant Bronze Age destruction layer. The airburst interpretation no longer stands in the published literature[^23][^24].

Airbursts remain a genuine and well-documented phenomenon, independent of the Tall el-Hammam claim[^25].

**See also:** [Sodom and Gomorrah (Is God Evil?)](/categories/god-evil#section-sodom-gomorrah).
`
    },
    {
      id: "lost-city-ubar",
      title: "Ubar and Radar Archaeology",
      tags: ["Archaeology"],
      content: `
Satellite and Space Shuttle radar can penetrate dry sand and reveal buried features. In the late 1980s and early 1990s a team including NASA's Jet Propulsion Laboratory used Landsat and Shuttle imaging radar to trace ancient caravan tracks converging in the Rub' al Khali[^26].

*   **The find.** Excavation at Shisr in Oman revealed a fortified caravan site associated with the frankincense trade, partly collapsed into a limestone sinkhole[^27][^28].

<?viz nasa/ubar?>

*   **The trade connection.** Frankincense and its Arabian trade routes appear in the Old Testament, and the commerce the site served is the commerce those texts describe[^29][^30].

The "lost city of Ubar" identification was largely a media framing. Archaeologists dispute whether Shisr is Ubar at all, and some regard the site as a modest caravan waystation rather than a great city. Ubar is not named in the Bible, so the scriptural connection is the frankincense trade generally rather than the site specifically[^31].
`
    },
    {
      id: "crucifixion-earthquake",
      title: "Dating the Crucifixion: Eclipse and Seismite",
      tags: ["New Testament"],
      content: `
Two independent lines of data converge on a narrow window, though neither is decisive alone[^32].

*   **The lunar eclipse.** NASA's eclipse catalogue confirms a partial lunar eclipse on 3 April AD 33, visible at moonrise from Jerusalem, which Humphreys and Waddington argued illuminates Peter's Pentecost citation of Joel[^33][^34].
*   **Why the moon reddens.** During an eclipse the earth's atmosphere refracts and scatters sunlight, allowing long-wavelength red light through. This is ordinary optics rather than an anomaly[^35][^36].
*   **The competing date.** Many scholars prefer AD 30, on which the eclipse argument does not work, so the date of the crucifixion remains genuinely unsettled[^37].
*   **The earthquake.** Williams and colleagues, analysing laminated Dead Sea sediments, identified a seismite layer dated to roughly AD 26 to 36, overlapping Pilate's governorship[^38][^39].

The seismite dating has limits. The authors noted that Matthew's earthquake could be one that occurred somewhat before or after the crucifixion and was in effect borrowed by the Gospel writer, or a local quake in that window too small to leave a historical record. Sediment dating at this resolution cannot isolate a single day, and the study does not claim to confirm Matthew's account, only that a regional seismic event in that period is consistent with it[^40].

**See also:** [Darkness Over the Land (Prophecy)](/categories/prophecy#section-darkness-land).
`
    },
    {
      id: "star-bethlehem",
      title: "The Star of Bethlehem",
      tags: ["New Testament"],
      content: `
NASA JPL's HORIZONS ephemeris system reconstructs planetary positions for any date with high precision, and the candidate events below genuinely occurred[^41].

*   **Jupiter and Saturn, 7 BC, in Pisces.** A real and rare triple conjunction. Babylonian astrology associated Jupiter with kingship and Pisces with the Levant, which would give Magi a reason to travel[^42].
*   **Jupiter and Venus, 17 June 2 BC, in Leo.** The two planets closed to within a few arcminutes, appearing nearly as a single very bright object[^43].

<?viz nasa/star?>


No candidate is conclusive. Matthew describes a star that went ahead of the Magi and stopped over a specific location, behaviour no conjunction, comet, nova or planet exhibits. Proposals include a supernova, a comet, a purely astrological interpretation, and a non-natural sign, each fitting parts of the account and straining others[^44][^42].

The dating problem cuts both ways. The 2 BC option conflicts with the traditional dating of Herod's death to 4 BC, while the 7 BC option requires a longer journey. Presenting any one of these as the Star of Bethlehem overstates what the astronomy can settle[^45].

**See also:** [Born in Bethlehem (Prophecy)](/categories/prophecy#section-bethlehem-birth).
`
    },
    {
      id: "hezekiah-sundial",
      title: "Hezekiah's Sundial and Atmospheric Refraction",
      tags: ["Old Testament"],
      content: `
The shadow moving backward on the steps of Ahaz has been explained by anomalous atmospheric refraction, in which light bends passing through air layers of sharply differing density and shifts the sun's apparent position[^46].

*   **The physics is real.** Refraction genuinely displaces the sun's apparent position near the horizon, and unusual temperature inversions produce documented distortions such as mirages and the Novaya Zemlya effect[^47][^48][^49].
*   **The scale required is not established.** Producing a shadow retreat large enough to be read as a sign on a stepped dial is a much stronger effect than ordinary refraction delivers, and no observation of that magnitude has been recorded[^50].

Refraction remains a physically conceivable mechanism rather than a corroborated explanation. The narrative frames the event as a sign given at Hezekiah's request ([2 Kings 20:8-11](https://www.biblegateway.com/passage/?search=2+Kings+20%3A8-11&version=NIV)), a category that a natural mechanism does not obviously improve on.
`
    },
    {
      id: "wyatt-and-ararat",
      title: "Ron Wyatt's Claims and the Ararat Anomaly",
      tags: ["Archaeology"],
      content: `
Videos and posts claiming that Noah's Ark, Pharaoh's chariots or the Ark of the Covenant have been found circulate widely, and most of them trace back to two sources: Ron Wyatt and the "Ararat anomaly"[^51][^52][^53].

**Ron Wyatt.** Wyatt (1933 to 1999) was an American nurse anaesthetist and amateur archaeologist who claimed a series of discoveries from the late 1970s onwards[^51][^53]:

*   **Noah's Ark** at the Durupınar site, a boat-shaped formation about 30 kilometres from Mount Ararat.
*   **Chariot wheels** on the floor of the Gulf of Aqaba, marking the Red Sea crossing.
*   **Mount Sinai** at Jabal al-Lawz in Saudi Arabia.
*   **The Ark of the Covenant** in a cave beneath the crucifixion site in Jerusalem, with Christ's blood on the mercy seat, which he said had 24 chromosomes instead of 46.

None of these claims has been independently verified. No sample of the chariot wheels or the blood was ever submitted for independent testing, and no one else has been shown the Ark of the Covenant[^51][^53].

**The Durupınar site.** The geologist Andrew Snelling, a young-earth creationist, examined the claims in 1992 and concluded that the site has a natural geological explanation. David Fasold, who had promoted the site with Wyatt, later co-wrote a 1996 paper with the geologist Lorence Collins concluding that the formation is a common geological structure[^53][^54]. Creationist organisations such as Creation Ministries International reject Wyatt's claims, so the criticism comes from Christians who would welcome a genuine find as well as from sceptics[^53][^51].


**Since 2026.** Those assessments came before the recent core drilling. A team at the site has since reported charred wood from about nine metres down, identified as fir and radiocarbon dated to the third millennium BC, and this site holds that Durupınar is Noah's Ark. The case rests on the new fieldwork, not on Wyatt's claims[^55]. See [Noah's Ark: The Durupınar Discoveries](/categories/archaeological#section-noahs-ark-durupinar).

**The Ararat anomaly.** A US Air Force reconnaissance flight in 1949 filmed a feature in the ice near the summit of Mount Ararat, then on the border with the Soviet Union. Six frames were released in 1995 to Porcher Taylor of the University of Richmond under the Freedom of Information Act, and later satellite images were taken of the same spot[^56][^52][^57]. Analysts disagree about the images. Farouk El-Baz of Boston University's Center for Remote Sensing said that all the images he had seen could be read as natural landforms, and that the feature looked to him like a ledge of rock in partial shadow under snow and ice. No one has reached and examined it on the ground[^56][^57].

Claims like these spread because they promise proof. When they fail, they damage the credibility of the much stronger archaeological evidence for the Bible, which is why Christian archaeologists and creationist scientists have been among their sharpest critics[^53][^52].

**See also:** [Archaeological Evidence](/categories/archaeological) and [Noah's Flood: Global, Regional or Local? (Evolution vs Creation)](/categories/evolution#section-the-flood).
`
    }
  ],
                sources: [
    "1. [Reference] Five Millennium Catalog of Solar Eclipses. NASA GSFC eclipse database. https://eclipse.gsfc.nasa.gov/SEcat5/catalog.html",
    "2. [News] NPR. 'Study: Wind May Have Helped Moses Part Red Sea' (interview with Carl Drews, 26 September 2010). https://www.npr.org/transcripts/130112925",
    "3. [Creationist] Answers in Genesis. 'Have NASA Computers Proved Joshua's Long Day?' https://answersingenesis.org/creationism/arguments-to-avoid/have-nasa-computers-proved-joshuas-long-day/",
    "4. [Academic] Humphreys, C. and Waddington, G. Solar eclipse of 1207 BC helps to date pharaohs. Astronomy & Geophysics 58.5 (2017). https://academic.oup.com/astrogeo/article/58/5/5.39/4159289",
    "5. [Commentary] Mosaic. 'No, the Book of Joshua Does Not Tell of a Rare Solar Eclipse.' https://ideas.tikvah.org/mosaic/columns/observations/no-the-book-of-joshua-does-not-tell-of-a-rare-solar-eclipse",
    "6. [Lexicon] Bible Hub. Hebrew 1826, damam, the verb rendered stand still or be silent. https://biblehub.com/hebrew/1826.htm",
    "7. [Reference] NASA GSFC. Solar eclipse catalogue, 1299 to 1200 BC, the interval containing the proposed Joshua eclipse. https://eclipse.gsfc.nasa.gov/SEcat5/SE-1299--1200.html",
    "8. [Academic] University of Cambridge. 'Oldest Recorded Solar Eclipse Helps Date the Egyptian Pharaohs.' https://www.cam.ac.uk/research/news/oldest-recorded-solar-eclipse-helps-date-the-egyptian-pharaohs",
    "9. [Commentary] Bible Hub. 'Commentaries on Joshua 10:13.' https://biblehub.com/commentaries/joshua/10-13.htm",
    "10. [Academic] Drews, C. and Han, W. Dynamics of Wind Setdown at Suez and the Eastern Nile Delta. PLOS ONE (2010), supported by the NASA Ocean Vector Winds Science Team. https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0012481",
    "11. [News] Christian Science Monitor. 'Moses' Parting of the Red Sea: Is There a Physical Explanation?' (21 September 2010). https://csmonitor.com/Science/2010/0921/Moses-parting-of-the-Red-Sea-Is-there-a-physical-explanation",
    "12. [Commentary] Bible Hub. 'Commentaries on Exodus 14:21.' https://biblehub.com/commentaries/exodus/14-21.htm",
    "13. [Academic] University of Colorado Boulder, CU Boulder Today. 'Parting the Waters: Computer Modeling Applies Physics to Red Sea Escape Route.' https://www.colorado.edu/today/2010/09/21/parting-waters-computer-modeling-applies-physics-red-sea-escape-route",
    "14. [Wikipedia] 'Crossing the Red Sea.' https://en.wikipedia.org/wiki/Crossing_the_Red_Sea",
    "15. [News] NBC News. 'Moses' Red Sea Parting Explained by Computer Model' (21 September 2010). https://www.nbcnews.com/news/amp/wbna39282470",
    "16. [News] SAPIENS. Pseudoscience About the Tall el-Hammam Site. https://www.sapiens.org/archaeology/tall-el-hammam/",
    "17. [Academic] PubMed. Retraction notice record for the Tall el-Hammam airburst paper. https://pubmed.ncbi.nlm.nih.gov/40275027/",
    "18. [Academic] Bunch, T. et al. RETRACTED ARTICLE: A Tunguska sized airburst destroyed Tall el-Hammam. Scientific Reports (2021). https://www.nature.com/articles/s41598-021-97778-3",
    "19. [Academic] Jaret, S. and Harris, R.S. No mineralogic or geochemical evidence of impact at Tall el-Hammam. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8956582/",
    "20. [Academic] Boslough, M. and Bruno, A. Misunderstandings about the Tunguska event, shock wave physics, and airbursts have resulted in misinterpretations of evidence at Tall el-Hammam. Scientific Reports 15 (2025). https://www.nature.com/articles/s41598-025-98362-9",
    "21. [Academic] Retraction Note: A Tunguska sized airburst destroyed Tall el-Hammam. Scientific Reports, 24 April 2025. https://www.nature.com/articles/s41598-025-99265-5",
    "22. [News] Retraction Watch. 'Sodom Comet Paper to Be Retracted Two Years After Editor's Note Acknowledging Concerns' (23 April 2025). https://retractionwatch.com/2025/04/23/sodom-comet-paper-to-be-retracted-two-years-after-editors-note-acknowledging-concerns/",
    "23. [Academic] T. E. Bunch. Retraction Note: A Tunguska sized airburst destroyed Tall el-Hammam a Middle Bronze Age city in the Jordan Valley near the Dead Sea. Scientific Reports, 2025. https://doi.org/10.1038/s41598-025-99265-5",
    "24. [Wikipedia] 'Tall el-Hammam.' https://en.wikipedia.org/wiki/Tall_el-Hammam",
    "25. [Academic] Lunar and Planetary Institute. Explore! Planetary Defense: Background, on asteroid impacts and airbursts such as Tunguska and Chelyabinsk. https://www.lpi.usra.edu/education/explore/planetary-defense/background/",
    "26. [Reference] NASA Earth Observatory. Secrets Beneath the Sand. Shuttle radar imaging in Arabia. https://earthobservatory.nasa.gov/images/90847/secrets-beneath-the-sand",
    "27. [Archaeology] Madain Project. 'Ubar (Shisr).' https://madainproject.com/ubar",
    "28. [Reference] NASA JPL. 'Space Radar Image of Ubar Optical/Radar' (PIA01302). https://www.jpl.nasa.gov/images/pia01302-space-radar-image-of-ubar-opticalradar/",
    "29. [Reference] 'Incense Route - Desert Cities in the Negev - UNESCO World Heritage Centre.' UNESCO. https://whc.unesco.org/en/list/1107",
    "30. [Wikipedia] 'Incense trade route.' https://en.wikipedia.org/wiki/Incense_trade_route",
    "31. [Wikipedia] 'Iram of the Pillars.' Including the disputed identification of Ubar with Shisr. https://en.wikipedia.org/wiki/Iram_of_the_Pillars",
    "32. [News] NBC News. 'Quake Reveals Day of Jesus' Crucifixion, Researchers Believe' (2012). https://www.nbcnews.com/news/amp/wbna47555983",
    "33. [Reference] NASA Eclipse Web Site. Lunar Eclipses: 0001 to 0100 AD, including 3 April AD 33. https://eclipse.gsfc.nasa.gov/LEcat5/LE0001-0100.html",
    "34. [Academic] Humphreys, C. J. and Waddington, W. G. Dating the Crucifixion. Nature 306 (1983). https://www.nature.com/articles/306743a0",
    "35. [Reference] NASA. Blood Moon Lunar Eclipse. Why the moon reddens during totality. https://www.nasa.gov/image-article/blood-moon-lunar-eclipse/",
    "36. [Reference] NASA Eclipse Web Site. Atmospheric refraction and the appearance of eclipsed bodies. https://eclipse.gsfc.nasa.gov/LEcat5/appearance.html",
    "37. [Wikipedia] Chronology of Jesus. The competing dates for the crucifixion. https://en.wikipedia.org/wiki/Chronology_of_Jesus",
    "38. [Academic] Williams, J. et al. An early first-century earthquake in the Dead Sea. International Geology Review 54 (2012). https://ui.adsabs.harvard.edu/abs/2012IGRv...54.1219W/abstract",
    "39. [Wikipedia] Pontius Pilate. Dates of his governorship of Judea. https://en.wikipedia.org/wiki/Pontius_Pilate",
    "40. [News] Live Science. 'Quake Reveals Day of Jesus' Crucifixion' (2012). https://www.livescience.com/20605-jesus-crucifixion.html",
    "41. [Reference] NASA JPL. HORIZONS ephemeris system, used to reconstruct historical planetary positions. https://ssd.jpl.nasa.gov/horizons/",
    "42. [Encyclopedia] New Advent, Catholic Encyclopedia. 'The Wise Men (Magi).' https://www.newadvent.org/cathen/09527a.htm",
    "43. [News] Astronomy Magazine. 'June 17, 2 BCE: A Conjunction Between Venus and Jupiter.' https://www.astronomy.com/today-in-the-history-of-astronomy/june-17-2-bce-a-conjunction-between-venus-and-jupiter/",
    "44. [Wikipedia] Star of Bethlehem. Survey of the conjunction, comet, nova and astrological proposals. https://en.wikipedia.org/wiki/Star_of_Bethlehem",
    "45. [Wikipedia] Herod the Great. The dating of his death and its bearing on the nativity. https://en.wikipedia.org/wiki/Herod_the_Great",
    "46. [Commentary] Bible Hub. 'Commentaries on 2 Kings 20:11.' https://biblehub.com/commentaries/2_kings/20-11.htm",
    "47. [Wikipedia] Novaya Zemlya effect. A documented extreme refraction phenomenon. https://en.wikipedia.org/wiki/Novaya_Zemlya_effect",
    "48. [Academic] 'Mirages and Green Flashes.' San Diego State University. https://aty.sdsu.edu/mirages/mirintro.html",
    "49. [Wikipedia] 'Mirage.' https://en.wikipedia.org/wiki/Mirage",
    "50. [Wikipedia] 'Atmospheric Refraction.' Magnitude of ordinary refraction near the horizon. https://en.wikipedia.org/wiki/Atmospheric_refraction",
    "51. [Wikipedia] 'Ron Wyatt.' His claims and their reception. https://en.wikipedia.org/wiki/Ron_Wyatt",
    "52. [Wikipedia] 'Searches for Noah's Ark.' https://en.wikipedia.org/wiki/Searches_for_Noah%27s_Ark",
    "53. [Christian Source] Creation Ministries International. Andrew Snelling, 'Special report: Amazing Ark expose' (1992). https://creation.com/en/articles/special-report-amazing-ark-expose-1992",
    "54. [Wikipedia] 'Durupinar site.' Including the 1996 Collins and Fasold paper. https://en.wikipedia.org/wiki/Durup%C4%B1nar_site",
    "55. [Research Team] Noah's Ark Scans. 'It's a Match! Carbon Dating Confirms Wood from the Durupınar Noah's Ark Site is from the Flood Era' (2026). https://noahsarkscans.substack.com/p/its-a-match-carbon-dating-confirms",
    "56. [Wikipedia] 'Ararat anomaly.' https://en.wikipedia.org/wiki/Ararat_anomaly",
    "57. [News] NBC News (2006). 'Satellite sleuth closes in on Noah's Ark mystery.' Including Farouk El-Baz's assessment. https://www.nbcnews.com/id/wbna11747932"
  ],
  lastUpdated: "30-10-2026"
}
