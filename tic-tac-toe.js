// something needs to hold the variable buttons pressed, so that 
// the ParentFunction does not reset the count
let buttonCount = 0

function ParentFunction()
{
    // know how many button presses happened.
    // if odd, make it X
    // if even, make it O
    buttonCount += 1;

    if (buttonCount % 2 === 1)
    {
        GenerateX()
    }
    else if (buttonCount % 2 === 0)
    {
        GenerateO()
    }
}

function GenerateX()
{
    // set the div that hosts this function to instead hold X.png
    // instead of a button

}
function GenerateO()
{
    // set the div that hosts this function to instead hold X.png
    // instead of a button
}
