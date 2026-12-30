import React, { FunctionComponent } from "react";
import Styles from "./article-preview.module.scss";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Post } from "../../lib/blog-posts";

/**
 * A news article as a card. The title is the only link, so a screen reader hears
 * just that, but its hit area covers the whole card. The photo is decorative here;
 * the article itself describes it.
 */
export const ArticlePreview: FunctionComponent<{ post: Post }> = ({ post }) => (
    <article className={Styles.card}>
        <div className={Styles.cardInner}>
            <div className={Styles.photo}>
                <Image src={post.image} alt={''} fill={true} className={Styles.photoImage}
                       sizes={'(min-width: 1440px) 452px, (min-width: 992px) 32vw, (min-width: 662px) 48vw, 100vw'}/>
            </div>
            <div className={Styles.text}>
                <h2 className={Styles.title}>
                    <Link href={`/posts/${post.slug}`} className={Styles.titleLink}>{post.title}</Link>
                </h2>
                {post.description && <p className={Styles.description}>{post.description}</p>}
            </div>
        </div>
    </article>
);
