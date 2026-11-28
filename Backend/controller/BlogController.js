// // // import Blog from "../models/Blogmodel.js";
// // // import cloudinary from "../config/cloudinary.js";

// // // // ── Cloudinary helpers ─────────────────────────────────────────

// // // const uploadToCloudinary = (buffer, folder = "blogs") =>
// // //   new Promise((resolve, reject) => {
// // //     const stream = cloudinary.uploader.upload_stream(
// // //       { folder },
// // //       (err, result) => {
// // //         if (err) return reject(err);
// // //         resolve(result.secure_url);
// // //       }
// // //     );
// // //     stream.end(buffer);
// // //   });

// // // /**
// // //  * Extracts the public_id from a Cloudinary secure_url and destroys it.
// // //  * Handles URLs with or without version segments (v1234567890/).
// // //  * Example URL:
// // //  *   https://res.cloudinary.com/<cloud>/image/upload/v1700000000/blogs/my-image.jpg
// // //  *   → public_id: blogs/my-image
// // //  */
// // // const deleteFromCloudinary = async (imageUrl) => {
// // //   if (!imageUrl) return;
// // //   try {
// // //     const url = new URL(imageUrl);
// // //     // pathname: /demo/image/upload/v1700000000/blogs/my-image.jpg
// // //     const parts = url.pathname.split("/");
// // //     const uploadIdx = parts.indexOf("upload");
// // //     if (uploadIdx === -1) return;

// // //     let afterUpload = parts.slice(uploadIdx + 1);

// // //     // Drop version segment if present (starts with "v" followed by digits)
// // //     if (/^v\d+$/.test(afterUpload[0])) afterUpload = afterUpload.slice(1);

// // //     // Drop transformation segments (e.g. "w_800,c_fill") — they contain commas or underscores with letters
// // //     afterUpload = afterUpload.filter(seg => !/^[a-z_]+_/.test(seg));

// // //     const publicId = afterUpload.join("/").replace(/\.[^/.]+$/, ""); // strip extension
// // //     await cloudinary.uploader.destroy(publicId);
// // //   } catch (err) {
// // //     console.error("Cloudinary delete error:", err.message);
// // //   }
// // // };

// // // // ── Controllers ────────────────────────────────────────────────

// // // export const createBlog = async (req, res) => {
// // //   try {
// // //     const data = { ...req.body };

// // //     if (typeof data.sections === "string") data.sections = JSON.parse(data.sections);
// // //     if (typeof data.faqs === "string")     data.faqs     = JSON.parse(data.faqs);
// // //     if (typeof data.tags === "string")     data.tags     = JSON.parse(data.tags);

// // //     if (req.file) {
// // //       data.heroImage = await uploadToCloudinary(req.file.buffer);
// // //     }

// // //     // publishedAt is also set by the pre-save hook, but set here too so the
// // //     // returned document has it immediately without a second round-trip.
// // //     if (data.status === "published" && !data.publishedAt) {
// // //       data.publishedAt = new Date();
// // //     }

// // //     const blog = await Blog.create(data);
// // //     res.status(201).json({ success: true, message: "Blog created successfully", blog });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // export const getAllBlogs = async (req, res) => {
// // //   try {
// // //     const { page = 1, limit = 10, search, category } = req.query;

// // //     const query = { status: "published" };
// // //     if (category) query.category = category;
// // //     if (search)   query.$text = { $search: search };

// // //     const [blogs, count] = await Promise.all([
// // //       Blog.find(query)
// // //         .sort({ publishedAt: -1 })
// // //         .limit(Number(limit))
// // //         .skip((Number(page) - 1) * Number(limit))
// // //         .select("-content -sections")
// // //         .exec(),
// // //       Blog.countDocuments(query),
// // //     ]);

// // //     res.status(200).json({
// // //       success: true,
// // //       count,
// // //       totalPages: Math.ceil(count / Number(limit)),
// // //       currentPage: Number(page),
// // //       blogs,
// // //     });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // export const getAllBlogsAdmin = async (req, res) => {
// // //   try {
// // //     const { page = 1, limit = 10, search, category, status } = req.query;

// // //     // Paginated list query — respects all filters including status
// // //     const query = {};
// // //     if (status)   query.status   = status;
// // //     if (category) query.category = category;
// // //     if (search)   query.$text    = { $search: search };

// // //     // Stats query — same filters EXCEPT status, so stat cards always show
// // //     // global published/draft totals regardless of which tab is active.
// // //     const statsQuery = {};
// // //     if (category) statsQuery.category = category;
// // //     if (search)   statsQuery.$text    = { $search: search };

// // //     const [blogs, count, publishedCount, draftCount] = await Promise.all([
// // //       Blog.find(query)
// // //         .sort({ createdAt: -1 })
// // //         .limit(Number(limit))
// // //         .skip((Number(page) - 1) * Number(limit))
// // //         .select("-content -sections")
// // //         .exec(),
// // //       Blog.countDocuments(query),
// // //       Blog.countDocuments({ ...statsQuery, status: "published" }),
// // //       Blog.countDocuments({ ...statsQuery, status: "draft" }),
// // //     ]);

// // //     res.status(200).json({
// // //       success: true,
// // //       count,
// // //       totalPages: Math.ceil(count / Number(limit)),
// // //       currentPage: Number(page),
// // //       publishedCount,
// // //       draftCount,
// // //       blogs,
// // //     });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // export const getBlogBySlug = async (req, res) => {
// // //   try {
// // //     const blog = await Blog.findOne({ slug: req.params.slug, status: "published" });
// // //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// // //     res.status(200).json({ success: true, blog });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // export const getBlogById = async (req, res) => {
// // //   try {
// // //     const blog = await Blog.findById(req.params.id);
// // //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// // //     res.status(200).json({ success: true, blog });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // export const updateBlog = async (req, res) => {
// // //   try {
// // //     const existing = await Blog.findById(req.params.id);
// // //     if (!existing) return res.status(404).json({ success: false, message: "Blog not found" });

// // //     const data = { ...req.body };

// // //     if (typeof data.sections === "string") data.sections = JSON.parse(data.sections);
// // //     if (typeof data.faqs === "string")     data.faqs     = JSON.parse(data.faqs);
// // //     if (typeof data.tags === "string")     data.tags     = JSON.parse(data.tags);

// // //     // Only stamp publishedAt the very first time the post goes live
// // //     if (data.status === "published" && !existing.publishedAt) {
// // //       data.publishedAt = new Date();
// // //     }

// // //     // Hero image handling — three cases:
// // //     //   1. Client wants the image removed entirely
// // //     //   2. Client is uploading a new image (replaces the old one)
// // //     //   3. No change — leave heroImage field untouched
// // //     if (data.removeHeroImage === "true") {
// // //       await deleteFromCloudinary(existing.heroImage);
// // //       // Use $unset to actually clear the field in MongoDB, not just set it to ""
// // //       delete data.removeHeroImage;
// // //       delete data.heroImage; // don't let a stale value from req.body win
// // //       await Blog.findByIdAndUpdate(req.params.id, { $unset: { heroImage: "" } });
// // //     } else if (req.file) {
// // //       await deleteFromCloudinary(existing.heroImage);
// // //       data.heroImage = await uploadToCloudinary(req.file.buffer);
// // //     } else {
// // //       // Prevent an accidental blank heroImage from req.body overwriting the real URL
// // //       delete data.heroImage;
// // //     }

// // //     const blog = await Blog.findByIdAndUpdate(req.params.id, data, {
// // //       new: true,
// // //       runValidators: true,
// // //     });

// // //     res.status(200).json({ success: true, message: "Blog updated successfully", blog });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // // // Soft-delete: sets status → "archived". Cloudinary image is kept.
// // // export const deleteBlog = async (req, res) => {
// // //   try {
// // //     const blog = await Blog.findByIdAndUpdate(
// // //       req.params.id,
// // //       { status: "archived" },
// // //       { new: true }
// // //     );
// // //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// // //     res.status(200).json({ success: true, message: "Blog archived successfully" });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };


// // // export const hardDeleteBlog = async (req, res) => {
// // //   try {
// // //     const blog = await Blog.findByIdAndDelete(req.params.id);
// // //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// // //     await deleteFromCloudinary(blog.heroImage);
// // //     res.status(200).json({ success: true, message: "Blog permanently deleted" });
// // //   } catch (error) {
// // //     res.status(500).json({ success: false, message: error.message });
// // //   }
// // // };

// // import Blog from "../models/Blogmodel.js";
// // import cloudinary from "../config/cloudinary.js";

// // // ── Cloudinary helpers ─────────────────────────────────────────

// // const uploadToCloudinary = (buffer, folder = "blogs") =>
// //   new Promise((resolve, reject) => {
// //     const stream = cloudinary.uploader.upload_stream(
// //       { folder },
// //       (err, result) => {
// //         if (err) return reject(err);
// //         resolve(result.secure_url);
// //       }
// //     );
// //     stream.end(buffer);
// //   });

// // /**
// //  * Extracts the public_id from a Cloudinary secure_url and destroys it.
// //  * Handles URLs with or without version segments (v1234567890/).
// //  * Example URL:
// //  *   https://res.cloudinary.com/<cloud>/image/upload/v1700000000/blogs/my-image.jpg
// //  *   → public_id: blogs/my-image
// //  */
// // const deleteFromCloudinary = async (imageUrl) => {
// //   if (!imageUrl) return;
// //   try {
// //     const url = new URL(imageUrl);
// //     // pathname: /demo/image/upload/v1700000000/blogs/my-image.jpg
// //     const parts = url.pathname.split("/");
// //     const uploadIdx = parts.indexOf("upload");
// //     if (uploadIdx === -1) return;

// //     let afterUpload = parts.slice(uploadIdx + 1);

// //     // Drop version segment if present (starts with "v" followed by digits)
// //     if (/^v\d+$/.test(afterUpload[0])) afterUpload = afterUpload.slice(1);

// //     // Drop transformation segments (e.g. "w_800,c_fill") — they contain commas or underscores with letters
// //     afterUpload = afterUpload.filter(seg => !/^[a-z_]+_/.test(seg));

// //     const publicId = afterUpload.join("/").replace(/\.[^/.]+$/, ""); // strip extension
// //     await cloudinary.uploader.destroy(publicId);
// //   } catch (err) {
// //     console.error("Cloudinary delete error:", err.message);
// //   }
// // };

// // // Escapes regex special characters in user-supplied search input so things
// // // like "C++" or "node.js" don't throw or behave unexpectedly as a regex.
// // const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// // // Builds a case-insensitive "search across multiple fields" filter.
// // // Used instead of $text so no text index needs to exist on the collection.
// // const buildSearchFilter = (search) => {
// //   const regex = new RegExp(escapeRegex(search), "i");
// //   return {
// //     $or: [
// //       { title: regex },
// //       { slug: regex },
// //       { excerpt: regex },
// //       { category: regex },
// //       { tags: regex },
// //     ],
// //   };
// // };

// // // ── Controllers ────────────────────────────────────────────────

// // export const createBlog = async (req, res) => {
// //   try {
// //     const data = { ...req.body };

// //     if (typeof data.sections === "string") data.sections = JSON.parse(data.sections);
// //     if (typeof data.faqs === "string")     data.faqs     = JSON.parse(data.faqs);
// //     if (typeof data.tags === "string")     data.tags     = JSON.parse(data.tags);

// //     if (req.file) {
// //       data.heroImage = await uploadToCloudinary(req.file.buffer);
// //     }

// //     // publishedAt is also set by the pre-save hook, but set here too so the
// //     // returned document has it immediately without a second round-trip.
// //     if (data.status === "published" && !data.publishedAt) {
// //       data.publishedAt = new Date();
// //     }

// //     const blog = await Blog.create(data);
// //     res.status(201).json({ success: true, message: "Blog created successfully", blog });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // export const getAllBlogs = async (req, res) => {
// //   try {
// //     const { page = 1, limit = 10, search, category } = req.query;

// //     const query = { status: "published" };
// //     if (category) query.category = category;
// //     if (search)   query.$text = { $search: search };

// //     const [blogs, count] = await Promise.all([
// //       Blog.find(query)
// //         .sort({ publishedAt: -1 })
// //         .limit(Number(limit))
// //         .skip((Number(page) - 1) * Number(limit))
// //         .select("-content -sections")
// //         .exec(),
// //       Blog.countDocuments(query),
// //     ]);

// //     res.status(200).json({
// //       success: true,
// //       count,
// //       totalPages: Math.ceil(count / Number(limit)),
// //       currentPage: Number(page),
// //       blogs,
// //     });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // export const getAllBlogsAdmin = async (req, res) => {
// //   try {
// //     const { page = 1, limit = 10, search, category, status } = req.query;

// //     // Paginated list query — respects all filters including status
// //     const query = {};
// //     if (status)   query.status   = status;
// //     if (category) query.category = category;
// //     if (search)   Object.assign(query, buildSearchFilter(search));

// //     // Stats query — same filters EXCEPT status, so stat cards always show
// //     // global published/draft totals regardless of which tab is active.
// //     const statsQuery = {};
// //     if (category) statsQuery.category = category;
// //     if (search)   Object.assign(statsQuery, buildSearchFilter(search));

// //     const [blogs, count, publishedCount, draftCount] = await Promise.all([
// //       Blog.find(query)
// //         .sort({ createdAt: -1 })
// //         .limit(Number(limit))
// //         .skip((Number(page) - 1) * Number(limit))
// //         .select("-content -sections")
// //         .exec(),
// //       Blog.countDocuments(query),
// //       Blog.countDocuments({ ...statsQuery, status: "published" }),
// //       Blog.countDocuments({ ...statsQuery, status: "draft" }),
// //     ]);

// //     res.status(200).json({
// //       success: true,
// //       count,
// //       totalPages: Math.ceil(count / Number(limit)),
// //       currentPage: Number(page),
// //       publishedCount,
// //       draftCount,
// //       blogs,
// //     });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // export const getBlogBySlug = async (req, res) => {
// //   try {
// //     const blog = await Blog.findOne({ slug: req.params.slug, status: "published" });
// //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// //     res.status(200).json({ success: true, blog });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // export const getBlogById = async (req, res) => {
// //   try {
// //     const blog = await Blog.findById(req.params.id);
// //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// //     res.status(200).json({ success: true, blog });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // export const updateBlog = async (req, res) => {
// //   try {
// //     const existing = await Blog.findById(req.params.id);
// //     if (!existing) return res.status(404).json({ success: false, message: "Blog not found" });

// //     const data = { ...req.body };

// //     if (typeof data.sections === "string") data.sections = JSON.parse(data.sections);
// //     if (typeof data.faqs === "string")     data.faqs     = JSON.parse(data.faqs);
// //     if (typeof data.tags === "string")     data.tags     = JSON.parse(data.tags);

// //     // Only stamp publishedAt the very first time the post goes live
// //     if (data.status === "published" && !existing.publishedAt) {
// //       data.publishedAt = new Date();
// //     }

// //     // Hero image handling — three cases:
// //     //   1. Client wants the image removed entirely
// //     //   2. Client is uploading a new image (replaces the old one)
// //     //   3. No change — leave heroImage field untouched
// //     if (data.removeHeroImage === "true") {
// //       await deleteFromCloudinary(existing.heroImage);
// //       // Use $unset to actually clear the field in MongoDB, not just set it to ""
// //       delete data.removeHeroImage;
// //       delete data.heroImage; // don't let a stale value from req.body win
// //       await Blog.findByIdAndUpdate(req.params.id, { $unset: { heroImage: "" } });
// //     } else if (req.file) {
// //       await deleteFromCloudinary(existing.heroImage);
// //       data.heroImage = await uploadToCloudinary(req.file.buffer);
// //     } else {
// //       // Prevent an accidental blank heroImage from req.body overwriting the real URL
// //       delete data.heroImage;
// //     }

// //     const blog = await Blog.findByIdAndUpdate(req.params.id, data, {
// //       new: true,
// //       runValidators: true,
// //     });

// //     res.status(200).json({ success: true, message: "Blog updated successfully", blog });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// // // Soft-delete: sets status → "archived". Cloudinary image is kept.
// // export const deleteBlog = async (req, res) => {
// //   try {
// //     const blog = await Blog.findByIdAndUpdate(
// //       req.params.id,
// //       { status: "archived" },
// //       { new: true }
// //     );
// //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// //     res.status(200).json({ success: true, message: "Blog archived successfully" });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };


// // export const hardDeleteBlog = async (req, res) => {
// //   try {
// //     const blog = await Blog.findByIdAndDelete(req.params.id);
// //     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
// //     await deleteFromCloudinary(blog.heroImage);
// //     res.status(200).json({ success: true, message: "Blog permanently deleted" });
// //   } catch (error) {
// //     res.status(500).json({ success: false, message: error.message });
// //   }
// // };

// import Blog from "../models/Blogmodel.js";
// import cloudinary from "../config/cloudinary.js";

// // ── Cloudinary helpers ─────────────────────────────────────────

// const uploadToCloudinary = (buffer, folder = "blogs") =>
//   new Promise((resolve, reject) => {
//     if (!buffer) {
//       return reject(
//         new Error("Image buffer missing - multer must use memoryStorage()")
//       );
//     }
//     const stream = cloudinary.uploader.upload_stream(
//       { folder, resource_type: "image" },
//       (err, result) => {
//         if (err) return reject(err);
//         resolve(result.secure_url);
//       }
//     );
//     stream.end(buffer);
//   });

// /**
//  * Extracts the public_id from a Cloudinary secure_url and destroys it.
//  * Handles optional transformation segments and version segment.
//  *   https://res.cloudinary.com/<cloud>/image/upload/v1700000000/blogs/my-image.jpg
//  *   -> public_id: blogs/my-image
//  */
// const deleteFromCloudinary = async (imageUrl) => {
//   if (!imageUrl) return;
//   try {
//     const url = new URL(imageUrl);
//     const parts = url.pathname.split("/");
//     const uploadIdx = parts.indexOf("upload");
//     if (uploadIdx === -1) return;

//     let rest = parts.slice(uploadIdx + 1).map(decodeURIComponent);

//     // Drop transformation segments (e.g. "w_800,c_fill" or "q_auto") that
//     // appear before the version / public id.
//     while (
//       rest.length > 1 &&
//       (rest[0].includes(",") || /^[a-z]{1,3}_[^/]+$/i.test(rest[0]))
//     ) {
//       rest.shift();
//     }

//     // Drop version segment (v1700000000)
//     if (rest.length > 1 && /^v\d+$/.test(rest[0])) rest.shift();

//     const publicId = rest.join("/").replace(/\.[^/.]+$/, "");
//     await cloudinary.uploader.destroy(publicId, {
//       resource_type: "image",
//       invalidate: true,
//     });
//   } catch (err) {
//     console.error("Cloudinary delete error:", err.message);
//   }
// };

// // ── Input helpers ──────────────────────────────────────────────

// const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// const buildSearchFilter = (search) => {
//   const regex = new RegExp(escapeRegex(search), "i");
//   return {
//     $or: [
//       { title: regex },
//       { slug: regex },
//       { excerpt: regex },
//       { category: regex },
//       { tags: regex },
//     ],
//   };
// };

// // Parses a JSON string sent via FormData; falls back safely instead of throwing.
// const parseList = (value, fallback = []) => {
//   if (Array.isArray(value)) return value;
//   if (typeof value !== "string" || !value.trim()) return fallback;
//   try {
//     const parsed = JSON.parse(value);
//     return Array.isArray(parsed) ? parsed : fallback;
//   } catch {
//     return fallback;
//   }
// };

// const parseTags = (value) => {
//   if (Array.isArray(value)) return value;
//   if (typeof value !== "string" || !value.trim()) return [];
//   try {
//     const parsed = JSON.parse(value);
//     if (Array.isArray(parsed)) return parsed;
//   } catch {
//     /* not JSON - treat as comma separated */
//   }
//   return value
//     .split(",")
//     .map((t) => t.trim())
//     .filter(Boolean);
// };

// // Removes "undefined"/"null" strings that FormData produces for missing values,
// // and normalises JSON-string fields.
// const normalizeBody = (body) => {
//   const data = {};
//   for (const [key, value] of Object.entries(body || {})) {
//     if (value === undefined || value === "undefined" || value === "null") continue;
//     data[key] = value;
//   }

//   if ("sections" in data) data.sections = parseList(data.sections);
//   if ("faqs" in data) data.faqs = parseList(data.faqs);
//   if ("tags" in data) data.tags = parseTags(data.tags);

//   // An empty string can't be cast to ObjectId
//   if (data.author === "") delete data.author;

//   return data;
// };

// const handleError = (res, error) => {
//   if (error?.code === 11000) {
//     return res.status(409).json({
//       success: false,
//       message: "A blog with this slug already exists. Please use a different slug.",
//     });
//   }
//   if (error?.name === "ValidationError") {
//     return res.status(400).json({ success: false, message: error.message });
//   }
//   return res.status(500).json({ success: false, message: error.message });
// };

// // ── Controllers ────────────────────────────────────────────────

// export const createBlog = async (req, res) => {
//   let uploadedUrl = null;
//   try {
//     const data = normalizeBody(req.body);
//     delete data.removeHeroImage;

//     if (req.file) {
//       uploadedUrl = await uploadToCloudinary(req.file.buffer);
//       data.heroImage = uploadedUrl;
//     } else if (!data.heroImage) {
//       delete data.heroImage;
//     }

//     if (data.status === "published" && !data.publishedAt) {
//       data.publishedAt = new Date();
//     }

//     const blog = await Blog.create(data);
//     res.status(201).json({ success: true, message: "Blog created successfully", blog });
//   } catch (error) {
//     // Don't leave an orphaned image behind if the DB save failed
//     if (uploadedUrl) await deleteFromCloudinary(uploadedUrl);
//     handleError(res, error);
//   }
// };

// export const getAllBlogs = async (req, res) => {
//   try {
//     const { page = 1, limit = 10, search, category } = req.query;

//     const query = { status: "published" };
//     if (category) query.category = category;
//     if (search) Object.assign(query, buildSearchFilter(search));

//     const [blogs, count] = await Promise.all([
//       Blog.find(query)
//         .sort({ publishedAt: -1 })
//         .limit(Number(limit))
//         .skip((Number(page) - 1) * Number(limit))
//         .select("-content -sections")
//         .exec(),
//       Blog.countDocuments(query),
//     ]);

//     res.status(200).json({
//       success: true,
//       count,
//       totalPages: Math.ceil(count / Number(limit)),
//       currentPage: Number(page),
//       blogs,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getAllBlogsAdmin = async (req, res) => {
//   try {
//     const { page = 1, limit = 10, search, category, status } = req.query;

//     const query = {};
//     if (status) query.status = status;
//     if (category) query.category = category;
//     if (search) Object.assign(query, buildSearchFilter(search));

//     const statsQuery = {};
//     if (category) statsQuery.category = category;
//     if (search) Object.assign(statsQuery, buildSearchFilter(search));

//     // NOTE: the list intentionally omits content/sections for speed.
//     // The edit page must load the full post via GET /:id (getBlogById).
//     const [blogs, count, publishedCount, draftCount] = await Promise.all([
//       Blog.find(query)
//         .sort({ createdAt: -1 })
//         .limit(Number(limit))
//         .skip((Number(page) - 1) * Number(limit))
//         .select("-content -sections")
//         .exec(),
//       Blog.countDocuments(query),
//       Blog.countDocuments({ ...statsQuery, status: "published" }),
//       Blog.countDocuments({ ...statsQuery, status: "draft" }),
//     ]);

//     res.status(200).json({
//       success: true,
//       count,
//       totalPages: Math.ceil(count / Number(limit)),
//       currentPage: Number(page),
//       publishedCount,
//       draftCount,
//       blogs,
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const getBlogBySlug = async (req, res) => {
//   try {
//     const blog = await Blog.findOne({ slug: req.params.slug, status: "published" });
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     res.status(200).json({ success: true, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Returns the FULL document (content, sections, faqs, SEO fields, heroImage)
// export const getBlogById = async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     res.status(200).json({ success: true, blog });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const updateBlog = async (req, res) => {
//   let newImageUrl = null;
//   try {
//     const existing = await Blog.findById(req.params.id);
//     if (!existing) return res.status(404).json({ success: false, message: "Blog not found" });

//     const data = normalizeBody(req.body);

//     // If the editor failed to load and sends blanks, never wipe required fields.
//     for (const field of ["title", "slug", "excerpt", "content"]) {
//       if (typeof data[field] === "string" && !data[field].trim()) delete data[field];
//     }

//     // Only stamp publishedAt the first time the post goes live
//     if (data.status === "published" && !existing.publishedAt) {
//       data.publishedAt = new Date();
//     }

//     // Hero image: remove / replace / leave untouched
//     const removeImage = data.removeHeroImage === "true" || data.removeHeroImage === true;
//     delete data.removeHeroImage;
//     delete data.heroImage; // a stale/blank body value must never overwrite the real URL

//     const update = { $set: data };

//     if (req.file) {
//       newImageUrl = await uploadToCloudinary(req.file.buffer);
//       update.$set.heroImage = newImageUrl;
//     } else if (removeImage) {
//       update.$unset = { heroImage: "" };
//     }

//     // Single atomic update - old image is only deleted after this succeeds
//     const blog = await Blog.findByIdAndUpdate(req.params.id, update, {
//       new: true,
//       runValidators: true,
//     });

//     if ((req.file || removeImage) && existing.heroImage) {
//       await deleteFromCloudinary(existing.heroImage);
//     }

//     res.status(200).json({ success: true, message: "Blog updated successfully", blog });
//   } catch (error) {
//     // Roll back the freshly uploaded image if the DB update failed
//     if (newImageUrl) await deleteFromCloudinary(newImageUrl);
//     handleError(res, error);
//   }
// };

// // Soft-delete: sets status -> "archived". Cloudinary image is kept.
// export const deleteBlog = async (req, res) => {
//   try {
//     const blog = await Blog.findByIdAndUpdate(
//       req.params.id,
//       { status: "archived" },
//       { new: true }
//     );
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     res.status(200).json({ success: true, message: "Blog archived successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// export const hardDeleteBlog = async (req, res) => {
//   try {
//     const blog = await Blog.findByIdAndDelete(req.params.id);
//     if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
//     await deleteFromCloudinary(blog.heroImage);
//     res.status(200).json({ success: true, message: "Blog permanently deleted" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };


import Blog from "../models/Blogmodel.js";
import { cloudinaryV2 as cloudinary } from "../config/cloudinary.js";

// ── Cloudinary helpers ─────────────────────────────────────────

const uploadToCloudinary = (buffer, folder = "blogs") =>
  new Promise((resolve, reject) => {
    if (!buffer) {
      return reject(
        new Error("Image buffer missing - multer must use memoryStorage()")
      );
    }
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (err, result) => {
        if (err) return reject(err);
        resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });

/**
 * Extracts the public_id from a Cloudinary secure_url and destroys it.
 *   https://res.cloudinary.com/<cloud>/image/upload/v1700000000/blogs/my-image.jpg
 *   -> public_id: blogs/my-image
 * Everything after the version segment (vNNNN) is the public_id, which is
 * more reliable than guessing which segments are transformations.
 */
const deleteFromCloudinary = async (imageUrl) => {
  if (!imageUrl) return;
  try {
    const url = new URL(imageUrl);
    const parts = url.pathname.split("/");
    const uploadIdx = parts.indexOf("upload");
    if (uploadIdx === -1) return;

    const rest = parts.slice(uploadIdx + 1).map(decodeURIComponent);
    const versionIdx = rest.findIndex((p) => /^v\d+$/.test(p));
    const idParts = versionIdx !== -1 ? rest.slice(versionIdx + 1) : rest;

    const publicId = idParts.join("/").replace(/\.[^/.]+$/, "");
    if (!publicId) return;

    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
      invalidate: true,
    });
  } catch (err) {
    console.error("Cloudinary delete error:", err.message);
  }
};

// ── Input helpers ──────────────────────────────────────────────

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Query params can arrive as arrays/objects (?search=a&search=b, ?category[$ne]=x).
// Only accept plain strings so they can't crash regex building or inject operators.
const asString = (v) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

const toPositiveInt = (v, fallback, max = Infinity) => {
  const n = parseInt(v, 10);
  if (!Number.isFinite(n) || n < 1) return fallback;
  return Math.min(n, max);
};

const buildSearchFilter = (search) => {
  const regex = new RegExp(escapeRegex(search), "i");
  return {
    $or: [
      { title: regex },
      { slug: regex },
      { excerpt: regex },
      { category: regex },
      { tags: regex },
    ],
  };
};

const parseList = (value, fallback = []) => {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string" || !value.trim()) return fallback;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

const parseTags = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    /* not JSON - treat as comma separated */
  }
  return value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
};

// Whitelist: stops clients from writing _id, createdAt, __v, etc.
const ALLOWED_FIELDS = [
  "title",
  "slug",
  "excerpt",
  "content",
  "sections",
  "faqs",
  "category",
  "tags",
  "author",
  "metaTitle",
  "metaDescription",
  "canonicalUrl",
  "focusKeyword",
  "status",
  "publishedAt",
];

// Drops "undefined"/"null" strings from FormData, keeps only allowed fields,
// and normalises JSON-string fields.
const normalizeBody = (body) => {
  const data = {};
  for (const key of ALLOWED_FIELDS) {
    const value = body?.[key];
    if (value === undefined || value === "undefined" || value === "null") continue;
    data[key] = value;
  }

  if ("sections" in data) data.sections = parseList(data.sections);
  if ("faqs" in data) data.faqs = parseList(data.faqs);
  if ("tags" in data) data.tags = parseTags(data.tags);

  // An empty string can't be cast to ObjectId / Date
  if (data.author === "") delete data.author;
  if (data.publishedAt === "") delete data.publishedAt;

  return data;
};

const handleError = (res, error) => {
  if (error?.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "A blog with this slug already exists. Please use a different slug.",
    });
  }
  if (error?.name === "ValidationError") {
    return res.status(400).json({ success: false, message: error.message });
  }
  if (error?.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid id or field value" });
  }
  console.error(error);
  return res.status(500).json({ success: false, message: "Server error" });
};

// ── Controllers ────────────────────────────────────────────────

export const createBlog = async (req, res) => {
  let uploadedUrl = null;
  try {
    const data = normalizeBody(req.body);

    if (req.file) {
      uploadedUrl = await uploadToCloudinary(req.file.buffer);
      data.heroImage = uploadedUrl;
    }

    if (data.status === "published" && !data.publishedAt) {
      data.publishedAt = new Date();
    }

    const blog = await Blog.create(data);
    res.status(201).json({ success: true, message: "Blog created successfully", blog });
  } catch (error) {
    // Don't leave an orphaned image behind if the DB save failed
    if (uploadedUrl) await deleteFromCloudinary(uploadedUrl);
    handleError(res, error);
  }
};

export const getAllBlogs = async (req, res) => {
  try {
    const page = toPositiveInt(req.query.page, 1);
    const limit = toPositiveInt(req.query.limit, 10, 50);
    const search = asString(req.query.search);
    const category = asString(req.query.category);

    const query = { status: "published" };
    if (category) query.category = category;
    if (search) Object.assign(query, buildSearchFilter(search));

    const [blogs, count] = await Promise.all([
      Blog.find(query)
        .sort({ publishedAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit)
        .select("-content -sections")
        .exec(),
      Blog.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      blogs,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getAllBlogsAdmin = async (req, res) => {
  try {
    const page = toPositiveInt(req.query.page, 1);
    const limit = toPositiveInt(req.query.limit, 10, 100);
    const search = asString(req.query.search);
    const category = asString(req.query.category);
    const status = asString(req.query.status);

    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;
    if (search) Object.assign(query, buildSearchFilter(search));

    const statsQuery = {};
    if (category) statsQuery.category = category;
    if (search) Object.assign(statsQuery, buildSearchFilter(search));

    // NOTE: the list intentionally omits content/sections for speed.
    // The edit page must load the full post via GET /:id (getBlogById).
    const [blogs, count, publishedCount, draftCount] = await Promise.all([
      Blog.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit)
        .select("-content -sections")
        .exec(),
      Blog.countDocuments(query),
      Blog.countDocuments({ ...statsQuery, status: "published" }),
      Blog.countDocuments({ ...statsQuery, status: "draft" }),
    ]);

    res.status(200).json({
      success: true,
      count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      publishedCount,
      draftCount,
      blogs,
    });
  } catch (error) {
    handleError(res, error);
  }
};

export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, status: "published" });
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.status(200).json({ success: true, blog });
  } catch (error) {
    handleError(res, error);
  }
};

// Returns the FULL document (content, sections, faqs, SEO fields, heroImage)
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.status(200).json({ success: true, blog });
  } catch (error) {
    handleError(res, error);
  }
};

export const updateBlog = async (req, res) => {
  let newImageUrl = null;
  try {
    const existing = await Blog.findById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: "Blog not found" });

    const data = normalizeBody(req.body);

    // If the editor failed to load and sends blanks, never wipe required fields.
    for (const field of ["title", "slug", "excerpt", "content"]) {
      if (typeof data[field] === "string" && !data[field].trim()) delete data[field];
    }

    // Only stamp publishedAt the first time the post goes live
    if (data.status === "published" && !existing.publishedAt && !data.publishedAt) {
      data.publishedAt = new Date();
    }

    // Hero image: remove / replace / leave untouched (heroImage is not whitelisted,
    // so a stale/blank body value can never overwrite the real URL)
    const removeImage =
      req.body?.removeHeroImage === "true" || req.body?.removeHeroImage === true;

    const update = { $set: data };

    if (req.file) {
      newImageUrl = await uploadToCloudinary(req.file.buffer);
      update.$set.heroImage = newImageUrl;
    } else if (removeImage) {
      update.$unset = { heroImage: "" };
    }

    // Single atomic update - old image is only deleted after this succeeds
    const blog = await Blog.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!blog) {
      // Deleted between the read and the update
      if (newImageUrl) await deleteFromCloudinary(newImageUrl);
      return res.status(404).json({ success: false, message: "Blog not found" });
    }

    if ((req.file || removeImage) && existing.heroImage) {
      await deleteFromCloudinary(existing.heroImage);
    }

    res.status(200).json({ success: true, message: "Blog updated successfully", blog });
  } catch (error) {
    // Roll back the freshly uploaded image if the DB update failed
    if (newImageUrl) await deleteFromCloudinary(newImageUrl);
    handleError(res, error);
  }
};

// Soft-delete: sets status -> "archived". Cloudinary image is kept.
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { status: "archived" },
      { new: true }
    );
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    res.status(200).json({ success: true, message: "Blog archived successfully" });
  } catch (error) {
    handleError(res, error);
  }
};

export const hardDeleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });
    await deleteFromCloudinary(blog.heroImage);
    res.status(200).json({ success: true, message: "Blog permanently deleted" });
  } catch (error) {
    handleError(res, error);
  }
};