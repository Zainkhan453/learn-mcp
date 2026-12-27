# Step 01 notes: Hello World

Live server: https://learn-mcp-step-01.zainkhan.workers.dev/mcp
Route: On my own 
Hours: in class 20 minutes · at home 1 hour · total 1 hour 20 minutes.

## What I built and how to run it
So,npm install, npm run dev, npm test, npm run deploy. I built an MCP server which has 2 tools greet and get_time and then I connected it with chatgpt and claude and tested it . It is working correctly now. When ask claude to greet a person and give his name , it uses the greet tool and show a greeting msg for that person. Similarly when i ask for time in a timezone of an area it gives me the time of that timezone also. 

## My decisions
1. my_subdomain learn-mcp-step-01.zainkhan i choose as i wanted it to be my subdomain.
2. A blank timezone gave an error because ?? only covers a missing value, not empty text. I changed it to timezone?.trim() || "UTC".

## Practice
Practice: 1 B, 2 D, 3 C

## Reflection
- What I learned: How to make MCP server on basic level, its testing manually .
- What was hard, and how I got past it: As such nothing was too much hard but a blank timezone giving an error was a bit tricky as it was only covering a missing value not the empty test so i changed it to timezone?.trim() || "UTC"
- What I will learn next on my own: I will keep on learing more about MCP apps . 