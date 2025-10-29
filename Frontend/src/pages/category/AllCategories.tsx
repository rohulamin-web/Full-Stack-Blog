import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useDeleteMutation,
  useGetCategoriesQuery,
} from "@/redux/modules/category/category.api";
import { Link } from "react-router";
import { toast } from "sonner";

function AllCategories() {
  const { data, isLoading } = useGetCategoriesQuery(undefined);

  const [deletCat] = useDeleteMutation();

  const handleDelete = async (id: string) => {
    const isConfirm = confirm("Are you sure want to delete it?");
    if (!isConfirm) {
      return;
    }

    try {
      await deletCat(id);
      toast.success("Category remove successfully");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1 className="text-2xl text-center font-bold my-8">All categories</h1>

      <Table className="border max-w-screen-md mx-auto py-6">
        <TableHeader>
          <TableRow>
            <TableHead>CL</TableHead>
            <TableHead>Title</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && (
            <TableRow>
              <TableCell colSpan={3}>Credit Card</TableCell>
            </TableRow>
          )}

          {data &&
            data.data.map(
              (cat: { _id: string; title: string }, index: number) => (
                <TableRow key={cat._id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{cat.title}</TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex gap-2">
                      <Button asChild className="cursor-pointer">
                        <Link to={`/me/edit-category/${cat._id}`}> Edit</Link>
                      </Button>
                      <Button
                        onClick={() => handleDelete(cat._id)}
                        className="cursor-pointer"
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            )}
        </TableBody>
      </Table>
    </div>
  );
}

export default AllCategories;
