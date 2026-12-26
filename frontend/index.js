const socket = io(`http://localhost:3000/`);

socket.on("connect", (socket) => {
  console.log("socket connected front");
});
socket.emit("newProduct", { message: "new product added" });
socket.on("productAdded", (data) => {
  console.log(data);
});
socket.on("addNewProductAdmin", (data) => {
  console.log(data);
});
