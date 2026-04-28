import { addPost, getPosts } from "@/database/postdb";
import {
  Button,
  Input,
  Label,
  ListBox,
  TextField,
  Select,
  Form,
  FieldError,
} from "@heroui/react";
import { revalidatePath } from "next/cache";

const ActionPage = () => {
  const posts = getPosts();

  const handlePostAction = async (formData) => {
    "use server";
    const title = formData.get("title");
    const description = formData.get("description");
    const price = formData.get("price");
    console.log({ title, description, price }, "from server", formData);

    addPost({ title, description, price });

    revalidatePath("/server-action");
  };

  return (
    <div>
      <h2 className="mt-6 font-extrabold text-4xl text-center">
        Server Action{" "}
      </h2>

      <div>
        <Form
          action={handlePostAction}
          className="flex max-w-5/12 flex-col gap-4 mx-auto p-12 border border-gray-100 rounded-xl mt-[5vh] shadow-xl"
        >
          <h2 className="text-center font-bold">Add AI Models</h2>
          <TextField
            isRequired
            minLength={4}
            className="w-full"
            name="title"
            type="text"
          >
            <Label>Title</Label>
            <Input placeholder="Enter Your Models Title" />
            <FieldError></FieldError>
          </TextField>
          <TextField className="w-full" name="description" type="text">
            <Label>Task Description</Label>
            <Input placeholder="Enter Task Description" />
          </TextField>

          <TextField isRequired className="w-full" name="price">
            <Label>Price</Label>
            <Input placeholder="Add Models price" />
          </TextField>

          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button type="submit"> Submit Task</Button>
        </Form>
      </div>
      <div className="grid grid-cols-3 gap-10 mt-20 max-w-11/12 mx-auto">
        {posts.map((post) => (
          <div
            className="border p-3 rounded-lg bg-blue-200 space-y-4"
            key={post.id}
          >
            <h1 className="font-bold text-center">{post.title}</h1>
            <p>{post.description}</p>
            <p className="font-bold text-xl">{post.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActionPage;
