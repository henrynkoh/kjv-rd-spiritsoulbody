/**
 * KJV-only verses aligned to the Milk Series lecture (Spirit, Soul, Body).
 * Korean (흠정역 한글성경전서) column is provided for you to fill from that translation only.
 */

export type VerseRow = {
  ref: string;
  kjv: string;
  kr: string;
};

export type Category = {
  id: string;
  title: string;
  verses: VerseRow[];
};

export const categories: Category[] = [
  {
    id: "first-principles",
    title: "First principles & milk (기초 원리, 젖)",
    verses: [
      {
        ref: "Hebrews 5:12",
        kjv: "For when for the time ye ought to be teachers, ye have need that one teach you again which be the first principles of the oracles of God; and are become such as have need of milk, and not of strong meat.",
        kr: "",
      },
      {
        ref: "Hebrews 5:13",
        kjv: "For every one that useth milk is unskilful in the word of righteousness: for he is a babe.",
        kr: "",
      },
      {
        ref: "Hebrews 5:14",
        kjv: "But strong meat belongeth to them that are of full age, even those who by reason of use have their senses exercised to discern both good and evil.",
        kr: "",
      },
      {
        ref: "1 Peter 2:2",
        kjv: "As newborn babes, desire the sincere milk of the word, that ye may grow thereby:",
        kr: "",
      },
    ],
  },
  {
    id: "spirit-soul-body",
    title: "Human constitution: spirit, soul, body (영, 혼, 몸)",
    verses: [
      {
        ref: "1 Thessalonians 5:23",
        kjv: "And the very God of peace sanctify you wholly; and I pray God your whole spirit and soul and body be preserved blameless unto the coming of our Lord Jesus Christ.",
        kr: "",
      },
      {
        ref: "Hebrews 4:12",
        kjv: "For the word of God is quick, and powerful, and sharper than any twoedged sword, piercing even to the dividing asunder of soul and spirit, and of the joints and marrow, and is a discerner of the thoughts and intents of the heart.",
        kr: "",
      },
      {
        ref: "Genesis 2:7",
        kjv: "And the LORD God formed man of the dust of the ground, and breathed into his nostrils the breath of life; and man became a living soul.",
        kr: "",
      },
      {
        ref: "Zechariah 12:1",
        kjv: "The burden of the word of the LORD for Israel, saith the LORD, which stretcheth forth the heavens, and layeth the foundation of the earth, and formeth the spirit of man within him.",
        kr: "",
      },
    ],
  },
  {
    id: "creation-heavens-earth",
    title: "Creation: heavens and earth (창조, 하늘과 땅)",
    verses: [
      {
        ref: "Genesis 1:1",
        kjv: "In the beginning God created the heaven and the earth.",
        kr: "",
      },
      {
        ref: "Genesis 1:26",
        kjv: "And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.",
        kr: "",
      },
      {
        ref: "Genesis 1:27",
        kjv: "So God created man in his own image, in the image of God created he him; male and female created he them.",
        kr: "",
      },
    ],
  },
  {
    id: "image-son-firstborn",
    title: "Image of God, Son, Firstborn (형상, 아들, 맏이)",
    verses: [
      {
        ref: "Colossians 1:15",
        kjv: "Who is the image of the invisible God, the firstborn of every creature:",
        kr: "",
      },
      {
        ref: "Hebrews 1:2",
        kjv: "Hath in these last days spoken unto us by his Son, whom he hath appointed heir of all things, by whom also he made the worlds;",
        kr: "",
      },
      {
        ref: "Hebrews 1:5",
        kjv: "For unto which of the angels said he at any time, Thou art my Son, this day have I begotten thee? And again, I will be to him a Father, and he shall be to me a Son?",
        kr: "",
      },
      {
        ref: "Hebrews 1:6",
        kjv: "And again, when he bringeth in the firstbegotten into the world, he saith, And let all the angels of God worship him.",
        kr: "",
      },
      {
        ref: "John 1:1",
        kjv: "In the beginning was the Word, and the Word was with God, and the Word was God.",
        kr: "",
      },
      {
        ref: "John 1:14",
        kjv: "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
        kr: "",
      },
      {
        ref: "Philippians 2:6",
        kjv: "Who, being in the form of God, thought it not robbery to be equal with God:",
        kr: "",
      },
      {
        ref: "Philippians 2:7",
        kjv: "But made himself of no reputation, and took upon him the form of a servant, and was made in the likeness of men:",
        kr: "",
      },
    ],
  },
  {
    id: "god-spirit-angels",
    title: "God is Spirit; angels as spirits; no body (아버지는 영, 천사는 영)",
    verses: [
      {
        ref: "John 4:24",
        kjv: "God is a Spirit: and they that worship him must worship him in spirit and in truth.",
        kr: "",
      },
      {
        ref: "Isaiah 42:1",
        kjv: "Behold my servant, whom I uphold; mine elect, in whom my soul delighteth; I have put my spirit upon him: he shall bring forth judgment to the Gentiles.",
        kr: "",
      },
      {
        ref: "Luke 24:39",
        kjv: "Behold my hands and my feet, that it is I myself: handle me, and see; for a spirit hath not flesh and bones, as ye see me have.",
        kr: "",
      },
      {
        ref: "Hebrews 1:7",
        kjv: "And of the angels he saith, Who maketh his angels spirits, and his ministers a flame of fire.",
        kr: "",
      },
      {
        ref: "Hebrews 1:14",
        kjv: "Are they not all ministering spirits, sent forth to minister for them who shall be heirs of salvation?",
        kr: "",
      },
    ],
  },
  {
    id: "blood-shedding-life",
    title: "Blood, shedding of blood, life in blood (피, 피 흘림, 생명)",
    verses: [
      {
        ref: "Genesis 9:5",
        kjv: "And surely your blood of your lives will I require; at the hand of every beast will I require it, and at the hand of man; at the hand of every man's brother will I require the life of man.",
        kr: "",
      },
      {
        ref: "Genesis 9:6",
        kjv: "Whoso sheddeth man's blood, by man shall his blood be shed: for in the image of God made he man.",
        kr: "",
      },
      {
        ref: "Leviticus 17:11",
        kjv: "For the life of the flesh is in the blood: and I have given it to you upon the altar to make an atonement for your souls: for it is the blood that maketh an atonement for the soul.",
        kr: "",
      },
      {
        ref: "Leviticus 17:14",
        kjv: "For it is the life of all flesh; the blood of it is for the life thereof: therefore I said unto the children of Israel, Ye shall eat the blood of no manner of flesh: for the life of all flesh is the blood thereof: whosoever eateth it shall be cut off.",
        kr: "",
      },
      {
        ref: "Hebrews 9:22",
        kjv: "And almost all things are by the law purged with blood; and without shedding of blood is no remission.",
        kr: "",
      },
      {
        ref: "Matthew 26:28",
        kjv: "For this is my blood of the new testament, which is shed for many for the remission of sins.",
        kr: "",
      },
    ],
  },
  {
    id: "soul-inward-man",
    title: "Soul as person; inward man; spirit of man (혼, 속사람, 영)",
    verses: [
      {
        ref: "Romans 7:14",
        kjv: "For we know that the law is spiritual: but I am carnal, sold under sin.",
        kr: "",
      },
      {
        ref: "Romans 7:18",
        kjv: "For I know that in me (that is, in my flesh,) dwelleth no good thing: for to will is present with me; but how to perform that which is good I find not.",
        kr: "",
      },
      {
        ref: "Romans 7:22",
        kjv: "For I delight in the law of God after the inward man:",
        kr: "",
      },
      {
        ref: "Romans 7:23",
        kjv: "But I see another law in my members, warring against the law of my mind, and bringing me into captivity to the law of sin which is in my members.",
        kr: "",
      },
      {
        ref: "Romans 7:24",
        kjv: "O wretched man that I am! who shall deliver me from the body of this death?",
        kr: "",
      },
      {
        ref: "2 Corinthians 4:16",
        kjv: "For which cause we faint not; but though our outward man perish, yet the inward man is renewed day by day.",
        kr: "",
      },
      {
        ref: "1 Corinthians 2:11",
        kjv: "For what man knoweth the things of a man, save the spirit of man which is in him? even so the things of God knoweth no man, but the Spirit of God.",
        kr: "",
      },
      {
        ref: "Proverbs 20:27",
        kjv: "The spirit of man is the candle of the LORD, searching all the inward parts of the belly.",
        kr: "",
      },
    ],
  },
  {
    id: "word-and-spirit",
    title: "Word for soul; Spirit for spirit (말씀·지혜—혼, 성령—영)",
    verses: [
      {
        ref: "2 Timothy 3:16",
        kjv: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:",
        kr: "",
      },
      {
        ref: "Ephesians 1:17",
        kjv: "That the God of our Lord Jesus Christ, the Father of glory, may give unto you the spirit of wisdom and revelation in the knowledge of him:",
        kr: "",
      },
      {
        ref: "John 14:26",
        kjv: "But the Comforter, which is the Holy Ghost, whom the Father will send in my name, he shall teach you all things, and bring all things to your remembrance, whatsoever I have said unto you.",
        kr: "",
      },
      {
        ref: "John 16:13",
        kjv: "Howbeit when he, the Spirit of truth, is come, he will guide you into all truth: for he shall not speak of himself; but whatsoever he shall hear, that shall he speak: and he will shew you things to come.",
        kr: "",
      },
    ],
  },
  {
    id: "darkness-satan-lucifer",
    title: "Darkness, Satan, Lucifer (어둠, 사탄, 루시퍼)",
    verses: [
      {
        ref: "Isaiah 14:12",
        kjv: "How art thou fallen from heaven, O Lucifer, son of the morning! how art thou cut down to the ground, which didst weaken the nations!",
        kr: "",
      },
      {
        ref: "Isaiah 14:13",
        kjv: "For thou hast said in thine heart, I will ascend into heaven, I will exalt my throne above the stars of God: I will sit also upon the mount of the congregation, in the sides of the north:",
        kr: "",
      },
      {
        ref: "Ezekiel 28:14",
        kjv: "Thou art the anointed cherub that covereth; and I have set thee so: thou wast upon the holy mountain of God; thou hast walked up and down in the midst of the stones of fire.",
        kr: "",
      },
      {
        ref: "Ezekiel 28:15",
        kjv: "Thou wast perfect in thy ways from the day that thou wast created, till iniquity was found in thee.",
        kr: "",
      },
      {
        ref: "Matthew 27:18",
        kjv: "For he knew that for envy they had delivered him.",
        kr: "",
      },
    ],
  },
  {
    id: "eden-trees-fall",
    title: "Eden, tree of life, tree of knowledge, fall (에덴, 생명나무, 선악과, 타락)",
    verses: [
      {
        ref: "Genesis 2:8",
        kjv: "And the LORD God planted a garden eastward in Eden; and there he put the man whom he had formed.",
        kr: "",
      },
      {
        ref: "Genesis 2:9",
        kjv: "And out of the ground made the LORD God to grow every tree that is pleasant to the sight, and good for food; the tree of life also in the midst of the garden, and the tree of knowledge of good and evil.",
        kr: "",
      },
      {
        ref: "Genesis 2:16",
        kjv: "And the LORD God commanded the man, saying, Of every tree of the garden thou mayest freely eat:",
        kr: "",
      },
      {
        ref: "Genesis 2:17",
        kjv: "But of the tree of the knowledge of good and evil, thou shalt not eat of it: for in the day that thou eatest thereof thou shalt surely die.",
        kr: "",
      },
      {
        ref: "Genesis 3:1",
        kjv: "Now the serpent was more subtil than any beast of the field which the LORD God had made. And he said unto the woman, Yea, hath God said, Ye shall not eat of every tree of the garden?",
        kr: "",
      },
      {
        ref: "Genesis 3:4",
        kjv: "And the serpent said unto the woman, Ye shall not surely die:",
        kr: "",
      },
      {
        ref: "Genesis 3:6",
        kjv: "And when the woman saw that the tree was good for food, and that it was pleasant to the eyes, and a tree to be desired to make one wise, she took of the fruit thereof, and did eat, and gave also unto her husband with her; and he did eat.",
        kr: "",
      },
      {
        ref: "Genesis 3:14",
        kjv: "And the LORD God said unto the serpent, Because thou hast done this, thou art cursed above all cattle, and above every beast of the field; upon thy belly shalt thou go, and dust shalt thou eat all the days of thy life:",
        kr: "",
      },
      {
        ref: "Genesis 3:17",
        kjv: "And unto Adam he said, Because thou hast hearkened unto the voice of thy wife, and hast eaten of the tree, of which I commanded thee, saying, Thou shalt not eat of it: cursed is the ground for thy sake; in sorrow shalt thou eat of it all the days of thy life;",
        kr: "",
      },
      {
        ref: "Genesis 3:19",
        kjv: "In the sweat of thy face shalt thou eat bread, till thou return unto the ground; for out of it wast thou taken: for dust thou art, and unto dust shalt thou return.",
        kr: "",
      },
      {
        ref: "Revelation 22:2",
        kjv: "In the midst of the street of it, and on either side of the river, was there the tree of life, which bare twelve manner of fruits, and yielded her fruit every month: and the leaves of the tree were for the healing of the nations.",
        kr: "",
      },
    ],
  },
  {
    id: "curse-sinful-flesh",
    title: "Curse, sinful flesh, death (저주, 죄의 몸, 사망)",
    verses: [
      {
        ref: "Romans 5:12",
        kjv: "Wherefore, as by one man sin entered into the world, and death by sin; and so death passed upon all men, for that all have sinned:",
        kr: "",
      },
      {
        ref: "Romans 6:23",
        kjv: "For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.",
        kr: "",
      },
      {
        ref: "Romans 8:3",
        kjv: "For what the law could not do, in that it was weak through the flesh, God sending his own Son in the likeness of sinful flesh, and for sin, condemned sin in the flesh:",
        kr: "",
      },
    ],
  },
  {
    id: "salvation-blood-christ",
    title: "Salvation: blood of Christ, redemption (구원, 그리스도의 피, 속량)",
    verses: [
      {
        ref: "Romans 5:8",
        kjv: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
        kr: "",
      },
      {
        ref: "Romans 5:9",
        kjv: "Much more then, being now justified by his blood, we shall be saved from wrath through him.",
        kr: "",
      },
      {
        ref: "John 19:34",
        kjv: "But one of the soldiers with a spear pierced his side, and forthwith came there out blood and water.",
        kr: "",
      },
      {
        ref: "Galatians 3:13",
        kjv: "Christ hath redeemed us from the curse of the law, being made a curse for us: for it is written, Cursed is every one that hangeth on a tree:",
        kr: "",
      },
      {
        ref: "Hebrews 9:14",
        kjv: "How much more shall the blood of Christ, who through the eternal Spirit offered himself without spot to God, purge your conscience from dead works to serve the living God?",
        kr: "",
      },
      {
        ref: "1 Peter 1:18",
        kjv: "Forasmuch as ye know that ye were not redeemed with corruptible things, as silver and gold, from your vain conversation received by tradition from your fathers;",
        kr: "",
      },
      {
        ref: "1 Peter 1:19",
        kjv: "But with the precious blood of Christ, as of a lamb without blemish and without spot:",
        kr: "",
      },
      {
        ref: "Ephesians 1:7",
        kjv: "In whom we have redemption through his blood, the forgiveness of sins, according to the riches of his grace;",
        kr: "",
      },
    ],
  },
  {
    id: "one-died-for-all",
    title: "One died for all; head and body (한 사람이 모든 이를 위하여 죽음, 머리와 몸)",
    verses: [
      {
        ref: "2 Corinthians 5:14",
        kjv: "For the love of Christ constraineth us; because we thus judge, that if one died for all, then were all dead:",
        kr: "",
      },
      {
        ref: "2 Corinthians 5:15",
        kjv: "And that he died for all, that they which live should not henceforth live unto themselves, but unto him which died for them, and rose again.",
        kr: "",
      },
      {
        ref: "Romans 6:10",
        kjv: "For in that he died, he died unto sin once: but in that he liveth, he liveth unto God.",
        kr: "",
      },
      {
        ref: "Colossians 1:18",
        kjv: "And he is the head of the body, the church: who is the beginning, the firstborn from the dead; that in all things he might have the preeminence.",
        kr: "",
      },
      {
        ref: "Ephesians 5:23",
        kjv: "For the husband is the head of the wife, even as Christ is the head of the church: and he is the saviour of the body.",
        kr: "",
      },
      {
        ref: "Ephesians 5:30",
        kjv: "For we are members of his body, of his flesh, and of his bones.",
        kr: "",
      },
    ],
  },
  {
    id: "resurrection-body-change",
    title: "Resurrection: body change (부활, 몸의 변화)",
    verses: [
      {
        ref: "1 Corinthians 15:42",
        kjv: "So also is the resurrection of the dead. It is sown in corruption; it is raised in incorruption:",
        kr: "",
      },
      {
        ref: "1 Corinthians 15:44",
        kjv: "It is sown a natural body; it is raised a spiritual body. There is a natural body, and there is a spiritual body.",
        kr: "",
      },
      {
        ref: "1 Corinthians 15:53",
        kjv: "For this corruptible must put on incorruption, and this mortal must put on immortality.",
        kr: "",
      },
      {
        ref: "Romans 8:23",
        kjv: "And not only they, but ourselves also, which have the firstfruits of the Spirit, even we ourselves groan within ourselves, waiting for the adoption, to wit, the redemption of our body.",
        kr: "",
      },
      {
        ref: "Philippians 3:21",
        kjv: "Who shall change our vile body, that it may be fashioned like unto his glorious body, according to the working whereby he is able even to subdue all things unto himself.",
        kr: "",
      },
    ],
  },
  {
    id: "law-murder-coveting",
    title: "Law, murder, coveting (법, 살인, 탐심)",
    verses: [
      {
        ref: "Exodus 20:13",
        kjv: "Thou shalt not kill.",
        kr: "",
      },
      {
        ref: "Exodus 20:17",
        kjv: "Thou shalt not covet thy neighbour's house, thou shalt not covet thy neighbour's wife, nor his manservant, nor his maidservant, nor his ox, nor his ass, nor any thing that is thy neighbour's.",
        kr: "",
      },
      {
        ref: "James 2:10",
        kjv: "For whosoever shall keep the whole law, and yet offend in one point, he is guilty of all.",
        kr: "",
      },
      {
        ref: "Romans 3:23",
        kjv: "For all have sinned, and come short of the glory of God;",
        kr: "",
      },
    ],
  },
  {
    id: "obedience-faith-of-jesus",
    title: "Obedience & faith of Jesus (순종, 예수 그리스도의 믿음)",
    verses: [
      {
        ref: "Philippians 2:8",
        kjv: "And being found in fashion as a man, he humbled himself, and became obedient unto death, even the death of the cross.",
        kr: "",
      },
      {
        ref: "Hebrews 12:2",
        kjv: "Looking unto Jesus the author and finisher of our faith; who for the joy that was set before him endured the cross, despising the shame, and is set down at the right hand of the throne of God.",
        kr: "",
      },
      {
        ref: "Hebrews 5:8",
        kjv: "Though he were a Son, yet learned he obedience by the things which he suffered;",
        kr: "",
      },
      {
        ref: "Romans 5:19",
        kjv: "For as by one man's disobedience many were made sinners, so by the obedience of one shall many be made righteous.",
        kr: "",
      },
    ],
  },
  {
    id: "life-death-body-soul",
    title: "Life and death: body vs soul (몸의 생사, 혼의 생사)",
    verses: [
      {
        ref: "Luke 9:60",
        kjv: "Jesus said unto him, Let the dead bury their dead: but go thou and preach the kingdom of God.",
        kr: "",
      },
      {
        ref: "James 2:26",
        kjv: "For as the body without the spirit is dead, so faith without works is dead also.",
        kr: "",
      },
    ],
  },
  {
    id: "circumcision-christ",
    title: "Circumcision of Christ (그리스도의 할례)",
    verses: [
      {
        ref: "Colossians 2:11",
        kjv: "In whom also ye are circumcised with the circumcision made without hands, in putting off the body of the sins of the flesh by the circumcision of Christ:",
        kr: "",
      },
    ],
  },
  {
    id: "clean-beast-lamb",
    title: "Clean beast, lamb without blemish (정결한 짐승, 흠 없는 어린 양)",
    verses: [
      {
        ref: "John 1:29",
        kjv: "The next day John seeth Jesus coming unto him, and saith, Behold the Lamb of God, which taketh away the sin of the world.",
        kr: "",
      },
      {
        ref: "1 Corinthians 15:3",
        kjv: "For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures;",
        kr: "",
      },
      {
        ref: "1 Corinthians 15:22",
        kjv: "For as in Adam all die, even so in Christ shall all be made alive.",
        kr: "",
      },
    ],
  },
  {
    id: "adoption-sons",
    title: "Adoption, sons of God (입양, 하나님의 자녀)",
    verses: [
      {
        ref: "Romans 8:15",
        kjv: "For ye have not received the spirit of bondage again to fear; but ye have received the Spirit of adoption, whereby we cry, Abba, Father.",
        kr: "",
      },
      {
        ref: "Romans 8:29",
        kjv: "For whom he did foreknow, he also did predestinate to be conformed to the image of his Son, that he might be the firstborn among many brethren.",
        kr: "",
      },
    ],
  },
  {
    id: "flesh-and-blood-hebrews",
    title: "Flesh and blood (Hebrews) (살과 피)",
    verses: [
      {
        ref: "Hebrews 2:14",
        kjv: "Forasmuch then as the children are partakers of flesh and blood, he also himself likewise took part of the same; that through death he might destroy him that had the power of death, that is, the devil;",
        kr: "",
      },
      {
        ref: "Hebrews 2:16",
        kjv: "For verily he took not on him the nature of angels; but he took on him the seed of Abraham.",
        kr: "",
      },
    ],
  },
  {
    id: "witness-blood-john",
    title: "Witness: blood and water (요한의 증거—피와 물)",
    verses: [
      {
        ref: "1 John 5:6",
        kjv: "This is he that came by water and blood, even Jesus Christ; not by water only, but by water and blood. And it is the Spirit that beareth witness, because the Spirit is truth.",
        kr: "",
      },
      {
        ref: "1 John 5:8",
        kjv: "And there are three that bear witness in earth, the spirit, and the water, and the blood: and these three agree in one.",
        kr: "",
      },
    ],
  },
  {
    id: "noah-violence-peace",
    title: "Noah: violence and peace (노아, 폭력과 평화)",
    verses: [
      {
        ref: "Genesis 6:11",
        kjv: "The earth also was corrupt before God, and the earth was filled with violence.",
        kr: "",
      },
      {
        ref: "Matthew 24:38",
        kjv: "For as in the days that were before the flood they were eating and drinking, marrying and giving in marriage, until the day that Noe entered into the ark,",
        kr: "",
      },
      {
        ref: "Matthew 24:39",
        kjv: "And knew not until the flood came, and took them all away; so shall also the coming of the Son of man be.",
        kr: "",
      },
    ],
  },
  {
    id: "body-dead-sin",
    title: "Body dead because of sin; Spirit life (몸은 죄로 말미암아 죽고, 영은 생명)",
    verses: [
      {
        ref: "Romans 8:10",
        kjv: "And if Christ be in you, the body is dead because of sin; but the Spirit is life because of righteousness.",
        kr: "",
      },
      {
        ref: "Romans 8:11",
        kjv: "But if the Spirit of him that raised up Jesus from the dead dwell in you, he that raised up Christ from the dead shall also quicken your mortal bodies by his Spirit that dwelleth in you.",
        kr: "",
      },
    ],
  },
];

/** All verses in order, no duplicates (by ref). */
export function getAllVersesDeduped(): VerseRow[] {
  const seen = new Set<string>();
  const out: VerseRow[] = [];
  for (const cat of categories) {
    for (const v of cat.verses) {
      if (seen.has(v.ref)) continue;
      seen.add(v.ref);
      out.push(v);
    }
  }
  return out;
}
