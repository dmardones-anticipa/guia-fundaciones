<?php
class App{
	function __construct(){
		$leng='es-CL';
		$setting=json_decode(file_get_contents('data/settings.json',true));
		$nav=json_decode(file_get_contents('data/navigation.json',true));
		
		//fin Extras
		$views=explode("/", $_GET['view']);
		include 'layouts/head-layout.php';
		echo '<body>';
		include 'layouts/header-layout.php';
		if(isset($_GET['view'])){
			$views=explode("/", $_GET['view']);
			if(is_file('views/'.$views[0].'-view.php')){
				include 'views/'.$views[0].'-view.php';
			}else{
				include 'views/Home-view.php';
			}
		}else{
			include 'views/Home-view.php';
		}
		include 'layouts/footer-layout.php';
		echo '<script 
        	src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" 
        	integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" 
        	crossorigin="anonymous">
    	</script>';
    	echo '<script src="js/toogleTheme.js"></script>';
		echo '</body></html>';
	}
}
?>