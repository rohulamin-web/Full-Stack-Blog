import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

const Blogs = () => {
  return (
   <>

    <div className="max-w-(--breakpoint-xl) mx-auto py-10 lg:py-16 px-6 xl:px-0 flex flex-col lg:flex-row items-start gap-10">
       {/* === right Column: Posts === */}
       <div>
        <h2 className="text-2xl font-bold mt-4 pb-2">Our blogs</h2>
         <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Card key={i} className="shadow-none overflow-hidden rounded-md py-0 relative">
            <Badge className="absolute top-10 right-10 rotate-45 rounded-none px-10 uppercase translate-x-1/2 -translate-y-1/2">
                 Popular $10
            </Badge>
            <CardHeader className="p-0">
               <img className="w-full " src="https://i.postimg.cc/zf6zv1kQ/pexels-fotios-photos-1006293.jpg" alt="image" />
            </CardHeader>
            <CardContent className="pb-6">
              <div className="flex items-center gap-3">
                <Badge className="bg-primary/5 text-primary hover:bg-primary/5 shadow-none">
                  Technology
                </Badge>
                <span className="font-medium text-xs text-muted-foreground">
                  5 min read
                </span>
              </div>
              <h3 className="mt-4 text-[1.30rem] font-semibold tracking-tight">
                A beginner&apos;s guide to blackchain for engineers
              </h3>
              <Button asChild size="sm" className="mt-6 shadow-none">
                <Link to="single-blog/abc">
                Read more <ChevronRight />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
       </div>
    </div>

   </>
  
  );
};

export default Blogs;
