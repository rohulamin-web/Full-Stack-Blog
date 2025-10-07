import { Badge } from "@/components/ui/badge";

function SinglePageContent() {
    return ( 
        <>
                    
        <div className="min-h-screen w-full flex flex-col gap-16 items-center justify-center px-6 py-16">
            <div className="text-center max-w-3xl">
            
                <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
                Customized Shadcn UI Blocks & Components
                </h1>
                <div className="flex items-center gap-3 justify-center py-6">
                        <Badge className="bg-primary/5 text-primary hover:bg-primary/5 shadow-none">
                        Technology
                        </Badge>
                        <span className="font-medium text-xs text-muted-foreground">
                        5 min read
                        </span>
                </div>
            </div>

            <div className="container mx-auto">
                <img className="w-full rounded-3xl " src="https://i.postimg.cc/zf6zv1kQ/pexels-fotios-photos-1006293.jpg" alt="image" />
            </div>
                
         
            <div className=" container mx-auto bg-accent rounded-xl">
                <div className="p-6">
                    <p className="text-foreground leading-[26px]">
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem illum laudantium aspernatur minima laboriosam amet quisquam, labore quas tenetur non? Sint quasi, rem perspiciatis aperiam quos, corporis, dicta totam culpa quo facere velit nobis neque repellendus a accusamus. Voluptates eum quaerat autem tenetur ducimus vero aliquid provident dolorum minus vitae blanditiis reprehenderit in optio impedit, non vel ad alias distinctio similique et maiores perspiciatis dolorem at? Dolores quaerat officia ad omnis. Distinctio esse totam id debitis necessitatibus explicabo tempora labore! Quam, eveniet! Sed suscipit veritatis a tempore quidem cumque libero dignissimos quas magnam rerum, porro reprehenderit dicta laborum cum qui! Obcaecati veritatis, nostrum distinctio aperiam, minus doloremque ipsam magnam fuga quis, eligendi voluptatem facere sunt! Odit cum iusto, at nobis a nemo? Odio quidem aperiam, iure saepe cupiditate, architecto quis deserunt distinctio harum at et voluptatem nulla blanditiis quam quibusdam nam corrupti a minima ex perspiciatis amet recusandae consequuntur? Fuga eveniet doloremque ratione exercitationem necessitatibus ullam recusandae et cupiditate corporis eius vitae amet, quaerat tenetur tempore praesentium vel perspiciatis obcaecati soluta adipisci dolor quos quis temporibus quae repudiandae. Blanditiis deserunt beatae commodi animi, nesciunt quasi quam provident nihil! Ducimus fuga laudantium ut eum quam magnam porro asperiores eligendi nihil quaerat!
                    </p>
                </div>
            </div>

        </div>
        
        </>
     );
}

export default SinglePageContent;