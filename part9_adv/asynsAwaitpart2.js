function fetchPostData(){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Post Data fetched")
        }, 2000);
    })
}

function fetchCommentData(){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Comment Data fetched")
        }, 3000);
    });
}

async function getBlogData(){
    try {
        console.log("Fetching blog data");
        //const postData = await fetchPostData();
        //const commetData = await fetchCommentData();
        const [postData,commetData] = await Promise.all([fetchPostData(),
        fetchCommentData()
        ]);
        console.log(postData);
        console.log(commetData);

        console.log("Fetch complete");
        
    } catch (error) {
        console.error("Error fetching blog data",error);
        
    }
}
getBlogData();
