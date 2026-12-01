<header>
    <div class="header">
        <div class="header__logo">
            <img src="" alt="" loading="lazy" decoding="async" />
        </div>
        <div class="header__nav">
            <?php
            /* var_dump($nav); */
            foreach($nav->menu as $item){
                if($item->submenu){
                    echo '<div class="nav__section">
                            <label class="nav__button"><p>'.$item->title.'</p></label>
                            <div class="submenu">';
                            foreach($item->submenu as $subItem){
                                echo '<a href="" class="submenu__button"><p>'.$subItem->title.'</p></a>';
                            }
                    echo '  </div>
                        </div>';
                }
                else{
                    echo '<a class="nav__button"><p>'.$item->title.'</p></a>';
                }
            }
            ?>
        </div>
        <label for="buttonNav">
            <input type="checkbox" class="buttonNav_checkbox">
            <span></span>
        </label>
    </div>
</header>