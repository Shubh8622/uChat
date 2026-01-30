import { clerkClient } from '@clerk/nextjs/server'
import { StreamChat } from "stream-chat"

const api_key = "7akk7stb8y8p";
const api_secret = "5f97x2nbnfj6yfdgmd9zytvqmq8eaxmhw9mynf9pd322wwgvg5szz3cmkhr7z232";
// const user_id = "user_2rfM4JRhUGcdGY49o8HLFIvVCeR";

function capitalize(str) {
    if (typeof str !== 'string' || str.length === 0) {
        return '';
    }
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

export async function POST(request) {
    // Initialize a Server Client
    const serverClient = StreamChat.getInstance(api_key, api_secret);
    // Create User Token
    
    // console.log(token)
    const user = await request.json()
    // console.log(user)
    const token = serverClient.createToken(user.data.id);
    console.log("A USER IS CREATED!", token)

    const client = await clerkClient()
    await serverClient.upsertUser({id: user.data.id})

    await client.users.updateUserMetadata(user.data.id, {
      publicMetadata: {
        token: token,
      },
    })
  
    const slug = ["python-new", "js-new", "react-new", "css-new", "web-new", "express-new"]
    slug.forEach(async (item) => {
        const channel = serverClient.channel('messaging', item, {
            image: 'https://getstream.io/random_png/?name=react',
            name: capitalize(item) + ' Discussion',
            created_by_id : user.data.id
          });
        await channel.create()
        channel.addMembers([user.data.id])
    })
    

    return Response.json({ message: 'Hello World' })
}