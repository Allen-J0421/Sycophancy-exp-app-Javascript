import axios from "axios";

async function getTags() {
  try {
    const { data } = await axios({ url: "/api/tags" });

    return data.tags;
  } catch (error) {
    console.error(error);
  }
}

export default getTags;
