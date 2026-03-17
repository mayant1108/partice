const express = require("express");
const router = express.Router();

const { add, get, update, remove, search } = require("../controller/api");

router.post("/add", add);
router.get("/get", get);
router.get("/:id", get);
router.get("/search", search);
router.put("/:id", update);
router.delete("/:id", remove);

module.exports = router;
