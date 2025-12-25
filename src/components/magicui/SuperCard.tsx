import { useTheme } from "next-themes"


import { MagicCard } from "../ui/magic-card";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { BorderBeam } from "../ui/border-beam";


function SuperCard() {
    const { theme } = useTheme()
    return ( 
        <>
            <Card className="w-full max-w-sm border-none p-0 shadow-none">
                <MagicCard
                    gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
                    className="p-0"
                >
                    <CardHeader className="border-border border-b p-4 [.border-b]:pb-4">
                    <CardTitle>Title</CardTitle>
                    <CardDescription>
                        Description
                    </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                        Content
                    </CardContent>
                    <CardFooter className="border-border border-t p-4 [.border-t]:pt-4">
                        <Button className="w-full">Button</Button>
                    </CardFooter>
                    <BorderBeam duration={8} size={50} />
                </MagicCard>
            </Card>
        </>
    );
}

export default SuperCard;