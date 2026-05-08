
for (i=1; i<=10; i++){

    if( i == 5)
        break;
    console.log("This will break when it reaches 5",i);
}

for (j=1; j<=10; j++){

    if (j== 6)
        continue;
    console.log("This will skip 6", j);
}