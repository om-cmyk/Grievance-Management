from sklearn.metrics.pairwise import cosine_similarity

def check_duplicate(new_vec, existing_vecs):
    similarity = cosine_similarity(new_vec, existing_vecs)
    return similarity.max()