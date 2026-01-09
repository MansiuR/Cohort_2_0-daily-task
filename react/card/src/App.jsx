import React from 'react'

const App = () => {

  const users = [
  {
    fullName: "Iron Man",
    description: "Genius billionaire, playboy, philanthropist.",
    profile: "https://upload.wikimedia.org/wikipedia/en/e/e0/Iron_Man_bleeding_edge.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/1/19/Iron_Man_Infobox.jpg",
    likesCount: 985432,
    postCount: 342,
    viewsCount: 4521987,
    followed: true
  },
  {
    fullName: "Captain America",
    description: "The first Avenger and symbol of freedom.",
    profile: "https://upload.wikimedia.org/wikipedia/en/9/91/CaptainAmerica109.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/3/37/Captain_America_The_First_Avenger_poster.jpg",
    likesCount: 875210,
    postCount: 298,
    viewsCount: 3987654,
    followed: false
  },
  {
    fullName: "Thor",
    description: "God of Thunder from Asgard.",
    profile: "https://upload.wikimedia.org/wikipedia/en/3/3c/Chris_Hemsworth_as_Thor.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/8/88/Thor_Ragnarok_poster.jpg",
    likesCount: 912345,
    postCount: 410,
    viewsCount: 4897654,
    followed: true
  },
  {
    fullName: "Hulk",
    description: "Strongest Avenger when angry.",
    profile: "https://upload.wikimedia.org/wikipedia/en/5/59/Hulk_%28comics_character%29.png",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/0/0f/The_Incredible_Hulk_poster.jpg",
    likesCount: 702345,
    postCount: 180,
    viewsCount: 2567890,
    followed: false
  },
  {
    fullName: "Black Widow",
    description: "Elite spy and master assassin.",
    profile: "https://upload.wikimedia.org/wikipedia/en/1/1e/Black_Widow_poster.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/f/f6/Black_Widow_%282021_film%29_poster.jpg",
    likesCount: 845678,
    postCount: 320,
    viewsCount: 3678452,
    followed: true
  },
  {
    fullName: "Spider-Man",
    description: "Your friendly neighborhood superhero.",
    profile: "https://upload.wikimedia.org/wikipedia/en/0/0c/Spiderman50.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/f/f9/Spider-Man_Homecoming_poster.jpg",
    likesCount: 1256789,
    postCount: 512,
    viewsCount: 6987452,
    followed: true
  },
  {
    fullName: "Batman",
    description: "The Dark Knight of Gotham City.",
    profile: "https://upload.wikimedia.org/wikipedia/en/1/17/Batman-BenAffleck.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg",
    likesCount: 1154321,
    postCount: 460,
    viewsCount: 7345678,
    followed: false
  },
  {
    fullName: "Superman",
    description: "Man of Steel and protector of Earth.",
    profile: "https://upload.wikimedia.org/wikipedia/en/3/35/Supermanflying.png",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/3/3a/Man_of_Steel_poster.jpg",
    likesCount: 1087654,
    postCount: 390,
    viewsCount: 6891234,
    followed: true
  },
  {
    fullName: "Wonder Woman",
    description: "Amazon princess and warrior.",
    profile: "https://upload.wikimedia.org/wikipedia/en/9/93/Wonder_Woman.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/e/ed/Wonder_Woman_%282017_film%29_poster.jpg",
    likesCount: 998765,
    postCount: 355,
    viewsCount: 5123987,
    followed: true
  },
  {
    fullName: "Doctor Strange",
    description: "Master of the Mystic Arts.",
    profile: "https://upload.wikimedia.org/wikipedia/en/c/c7/Doctor_Strange_%282016_film%29_poster.jpg",
    coverImage: "https://upload.wikimedia.org/wikipedia/en/1/17/Doctor_Strange_in_the_Multiverse_of_Madness_poster.jpg",
    likesCount: 887654,
    postCount: 275,
    viewsCount: 4765432,
    followed: false
  }
];

  return (
    <div className='bg-slate-800 h-screen text-white'>
      {users.map(function(e){
        return <h1>{e.fullName}</h1>
      })}
    </div>
  )
}

export default App